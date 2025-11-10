import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import { nanoid } from "nanoid";
import { User } from "./models/User";
import { Product } from "./models/Product";
import { Order } from "./models/Order";
import { authenticate, requireAdmin, AuthRequest } from "./middleware/auth";
import { upload, uploadToCloudinary } from "./middleware/upload";
import { connectDB } from "./db";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Connect to MongoDB
  await connectDB();

  // Helper function to handle validation errors
  const validateRequest = (req: any, res: any) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ message: errors.array()[0].msg });
      return false;
    }
    return true;
  };

  // ============ AUTH ROUTES ============
  
  // Register
  app.post(
    "/api/auth/register",
    [
      body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
      body("email").isEmail().withMessage("Valid email required"),
      body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    ],
    async (req, res) => {
      try {
        if (!validateRequest(req, res)) return;

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
          return res.status(400).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
          name,
          email,
          password: hashedPassword,
          isAdmin: false,
        });

        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        res.json({
          token,
          user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            createdAt: user.createdAt,
          },
        });
      } catch (error: any) {
        res.status(500).json({ message: error.message || "Registration failed" });
      }
    }
  );

  // Login
  app.post(
    "/api/auth/login",
    [
      body("email").isEmail().withMessage("Valid email required"),
      body("password").notEmpty().withMessage("Password is required"),
    ],
    async (req, res) => {
      try {
        if (!validateRequest(req, res)) return;

        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
          return res.status(401).json({ message: "Invalid email or password" });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
          return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        res.json({
          token,
          user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            createdAt: user.createdAt,
          },
        });
      } catch (error: any) {
        res.status(500).json({ message: error.message || "Login failed" });
      }
    }
  );

  // Get current user
  app.get("/api/auth/me", authenticate, async (req: AuthRequest, res) => {
    res.json(req.user);
  });

  // ============ PRODUCT ROUTES ============

  // Get all products with pagination, search, filters
  app.get("/api/products", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 12;
      const search = req.query.search as string || "";
      const category = req.query.category as string || "";
      const sort = req.query.sort as string || "";

      const query: any = {};

      if (search) {
        query.title = { $regex: search, $options: "i" };
      }

      if (category) {
        query.category = category;
      }

      let sortOptions: any = { createdAt: -1 };
      if (sort === "price_asc") {
        sortOptions = { price: 1 };
      } else if (sort === "price_desc") {
        sortOptions = { price: -1 };
      } else if (sort === "newest") {
        sortOptions = { createdAt: -1 };
      }

      const total = await Product.countDocuments(query);
      const products = await Product.find(query)
        .sort(sortOptions)
        .limit(limit)
        .skip((page - 1) * limit);

      res.json({
        products,
        meta: {
          page,
          pages: Math.ceil(total / limit),
          total,
        },
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch products" });
    }
  });

  // Get single product
  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch product" });
    }
  });

  // Create product (admin only)
  app.post(
    "/api/products",
    authenticate,
    requireAdmin,
    [
      body("title").trim().notEmpty().withMessage("Title is required"),
      body("description").trim().notEmpty().withMessage("Description is required"),
      body("price").isFloat({ min: 0 }).withMessage("Price must be positive"),
      body("category").trim().notEmpty().withMessage("Category is required"),
      body("stock").isInt({ min: 0 }).withMessage("Stock must be non-negative"),
      body("images").isArray({ min: 1 }).withMessage("At least one image is required"),
    ],
    async (req, res) => {
      try {
        if (!validateRequest(req, res)) return;

        const product = await Product.create(req.body);
        res.status(201).json(product);
      } catch (error: any) {
        res.status(500).json({ message: error.message || "Failed to create product" });
      }
    }
  );

  // Update product (admin only)
  app.put("/api/products/:id", authenticate, requireAdmin, async (req, res) => {
    try {
      const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to update product" });
    }
  });

  // Delete product (admin only)
  app.delete("/api/products/:id", authenticate, requireAdmin, async (req, res) => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json({ message: "Product deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to delete product" });
    }
  });

  // Upload images
  app.post("/api/upload", authenticate, requireAdmin, upload.array("images", 5), async (req, res) => {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: "No images uploaded" });
      }

      const uploadPromises = (req.files as Express.Multer.File[]).map((file) =>
        uploadToCloudinary(file.buffer)
      );

      const urls = await Promise.all(uploadPromises);
      res.json({ urls });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to upload images" });
    }
  });

  // ============ ORDER ROUTES ============

  // Create order
  app.post(
    "/api/orders",
    authenticate,
    [
      body("items").isArray({ min: 1 }).withMessage("Order must have at least one item"),
      body("shipping.name").trim().notEmpty().withMessage("Name is required"),
      body("shipping.phone").trim().notEmpty().withMessage("Phone is required"),
      body("shipping.address").trim().notEmpty().withMessage("Address is required"),
      body("shipping.city").trim().notEmpty().withMessage("City is required"),
      body("shipping.pincode").trim().notEmpty().withMessage("Pincode is required"),
      body("totalAmount").isFloat({ min: 0 }).withMessage("Total amount must be positive"),
    ],
    async (req: AuthRequest, res) => {
      try {
        if (!validateRequest(req, res)) return;

        const orderId = nanoid(10);
        const order = await Order.create({
          ...req.body,
          orderId,
          user: req.user._id,
        });

        res.status(201).json(order);
      } catch (error: any) {
        res.status(500).json({ message: error.message || "Failed to create order" });
      }
    }
  );

  // Get all orders (admin only)
  app.get("/api/orders", authenticate, requireAdmin, async (req, res) => {
    try {
      const orders = await Order.find().sort({ createdAt: -1 }).populate("user", "name email");
      res.json(orders);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch orders" });
    }
  });

  // Get user orders
  app.get("/api/orders/user/:userId", authenticate, async (req: AuthRequest, res) => {
    try {
      if (req.user._id.toString() !== req.params.userId && !req.user.isAdmin) {
        return res.status(403).json({ message: "Not authorized to view these orders" });
      }

      const orders = await Order.find({ user: req.params.userId }).sort({ createdAt: -1 });
      res.json(orders);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch orders" });
    }
  });

  // Update order status (admin only)
  app.put("/api/orders/:id/status", authenticate, requireAdmin, async (req, res) => {
    try {
      const { orderStatus } = req.body;
      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { orderStatus },
        { new: true }
      );

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.json(order);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to update order status" });
    }
  });

  // ============ ADMIN ROUTES ============

  // Get dashboard stats
  app.get("/api/admin/dashboard", authenticate, requireAdmin, async (req, res) => {
    try {
      const totalProducts = await Product.countDocuments();
      const totalOrders = await Order.countDocuments();
      const pendingOrdersCount = await Order.countDocuments({ orderStatus: "Pending" });

      const ordersWithTotal = await Order.find();
      const totalRevenue = ordersWithTotal.reduce((sum, order) => sum + order.totalAmount, 0);

      res.json({
        totalProducts,
        totalOrders,
        totalRevenue,
        pendingOrdersCount,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch dashboard stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
