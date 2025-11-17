import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Cookies from 'js-cookie';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => {
        console.log('Auth store: Setting user and isAuthenticated to true', user);
        set({ user, isAuthenticated: true });
      },
      logout: () => {
        console.log('Auth store: Logging out');
        set({ user: null, isAuthenticated: false });
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
        localStorage.removeItem('auth-storage');
      },
      checkAuth: () => {
        const accessToken = Cookies.get('accessToken');
        const currentState = get();
        console.log('Auth store: Checking auth. Token exists:', !!accessToken, 'Current auth state:', currentState.isAuthenticated, 'User:', currentState.user);
        
        // If we have a token and user data, ensure we're authenticated
        if (accessToken && currentState.user) {
          if (!currentState.isAuthenticated) {
            console.log('Auth store: Token and user found, setting authenticated to true');
            set({ isAuthenticated: true });
          }
        }
        // If we have a token but no user, keep authenticated (user will be fetched)
        else if (accessToken && !currentState.user) {
          console.log('Auth store: Token found but no user data, setting authenticated to true');
          set({ isAuthenticated: true });
        }
        // If no token but we think we're authenticated, clear everything
        else if (!accessToken && currentState.isAuthenticated) {
          console.log('Auth store: No token found but authenticated, clearing auth state');
          set({ user: null, isAuthenticated: false });
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }), // Only persist user, not isAuthenticated
    }
  )
);