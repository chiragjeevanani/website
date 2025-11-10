import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, RegisterUser, User } from '@shared/schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useAuth } from '@/lib/auth-context';
import { Link, useLocation } from 'wouter';
import { Package } from 'lucide-react';

export default function Register() {
  const { toast } = useToast();
  const { login } = useAuth();
  const [, setLocation] = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterUser>({
    resolver: zodResolver(registerSchema),
  });

  const registerMutation = useMutation({
    mutationFn: async (userData: RegisterUser) => {
      return await apiRequest('POST', '/api/auth/register', userData);
    },
    onSuccess: (data: { token: string; user: User }) => {
      login(data.token, data.user);
      toast({
        title: 'Account created successfully',
        description: `Welcome to ShopHub, ${data.user.name}!`,
      });
      setLocation('/');
    },
    onError: (error: any) => {
      toast({
        title: 'Registration failed',
        description: error.message || 'Failed to create account. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: RegisterUser) => {
    registerMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <div className="inline-flex items-center gap-2 mb-4 hover-elevate rounded-md px-3 py-2">
              <Package className="h-8 w-8 text-primary" />
              <span className="font-heading font-bold text-2xl">ShopHub</span>
            </div>
          </Link>
          <h1 className="font-heading font-bold text-3xl mb-2">Create Account</h1>
          <p className="text-muted-foreground">Sign up to start shopping</p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                Full Name
              </Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="John Doe"
                data-testid="input-name"
              />
              {errors.name && (
                <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="you@example.com"
                data-testid="input-email"
              />
              {errors.email && (
                <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-medium mb-2 block">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                {...register('password')}
                placeholder="••••••••"
                data-testid="input-password"
              />
              {errors.password && (
                <p className="text-sm text-destructive mt-1">{errors.password.message}</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                Must be at least 6 characters
              </p>
            </div>

            <Button
              type="submit"
              disabled={registerMutation.isPending}
              className="w-full h-12 text-base"
              data-testid="button-submit"
            >
              {registerMutation.isPending ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link href="/login">
              <a className="font-semibold text-primary hover:underline" data-testid="link-login">
                Sign in
              </a>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
