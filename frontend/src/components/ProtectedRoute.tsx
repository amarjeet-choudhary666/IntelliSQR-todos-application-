import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Layout } from './Layout';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);

  console.log('ProtectedRoute: isAuthenticated:', isAuthenticated, 'user:', user);

  if (!isAuthenticated) {
    console.log('ProtectedRoute: Not authenticated, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
};
