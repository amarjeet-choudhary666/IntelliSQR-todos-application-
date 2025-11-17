import { useAuthStore } from '../store/authStore';
import Cookies from 'js-cookie';

export const AuthDebug = () => {
  const { user, isAuthenticated } = useAuthStore();
  const accessToken = Cookies.get('accessToken');
  const refreshToken = Cookies.get('refreshToken');

  return (
    <div style={{ 
      position: 'fixed', 
      bottom: 10, 
      right: 10, 
      background: 'white', 
      border: '2px solid black', 
      padding: '10px',
      fontSize: '12px',
      maxWidth: '300px',
      zIndex: 9999
    }}>
      <h3 style={{ margin: '0 0 10px 0' }}>Auth Debug</h3>
      <div><strong>isAuthenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}</div>
      <div><strong>User:</strong> {user ? user.name : 'None'}</div>
      <div><strong>Access Token:</strong> {accessToken ? 'Present' : 'Missing'}</div>
      <div><strong>Refresh Token:</strong> {refreshToken ? 'Present' : 'Missing'}</div>
      <div><strong>LocalStorage:</strong> {localStorage.getItem('auth-storage') ? 'Present' : 'Missing'}</div>
    </div>
  );
};
