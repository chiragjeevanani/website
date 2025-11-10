import { QueryClient } from "@tanstack/react-query";

async function handleResponse(response: Response) {
  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
    throw new Error('Session expired. Please login again.');
  }

  const text = await response.text();
  if (!text) {
    if (!response.ok) {
      throw new Error(`Request failed: ${response.statusText}`);
    }
    return null;
  }

  try {
    const data = JSON.parse(text);
    if (!response.ok) {
      throw new Error(data.message || `Request failed: ${response.statusText}`);
    }
    return data;
  } catch (e) {
    if (!response.ok) {
      throw new Error(`Request failed: ${response.statusText}`);
    }
    return text;
  }
}

export async function apiRequest(method: string, url: string, data?: any) {
  const token = localStorage.getItem('token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    method,
    headers,
    body: data ? JSON.stringify(data) : undefined,
    credentials: 'include',
  });

  return handleResponse(response);
}

async function defaultFetcher({ queryKey }: { queryKey: any[] }) {
  const [url, params] = queryKey;
  
  if (!url) {
    throw new Error('No URL provided');
  }

  let fullUrl = url;
  if (params && typeof params === 'object') {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      fullUrl = `${url}?${queryString}`;
    }
  }

  const token = localStorage.getItem('token');
  const headers: HeadersInit = {};

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(fullUrl, {
    headers,
    credentials: 'include',
  });

  return handleResponse(response);
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: defaultFetcher,
      staleTime: 1000 * 60,
      retry: false,
    },
  },
});
