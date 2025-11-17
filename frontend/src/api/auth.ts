import api from './index';
import Cookies from 'js-cookie';

export const authAPI = {
  register: async (data: { name: string; email: string; password: string }) => {
    const response = await api.post('/auth/register', data);
    console.log('Register response:', response.data);
    
    if (response.data.data?.accessToken) {
      Cookies.set('accessToken', response.data.data.accessToken, { expires: 1/36 }); // 40 minutes
      console.log('Access token saved:', Cookies.get('accessToken'));
    }
    if (response.data.data?.refreshToken) {
      Cookies.set('refreshToken', response.data.data.refreshToken, { expires: 7 }); // 7 days
      console.log('Refresh token saved:', Cookies.get('refreshToken'));
    }
    return response.data;
  },
  login: async (data: { email: string; password: string }) => {
    console.log('=== LOGIN REQUEST ===');
    console.log('Request data:', data);
    
    const response = await api.post('/auth/login', data);
    
    console.log('=== LOGIN RESPONSE ===');
    console.log('Full response:', response);
    console.log('Response data:', response.data);
    console.log('Response data.data:', response.data.data);
    console.log('Cookies from server (document.cookie):', document.cookie);
    
    const responseData = response.data.data || response.data;
    console.log('Extracted responseData:', responseData);
    
    if (responseData?.accessToken) {
      console.log('Setting accessToken:', responseData.accessToken.substring(0, 20) + '...');
      Cookies.set('accessToken', responseData.accessToken, { expires: 1/36 }); // 40 minutes
      console.log('Access token saved, verification:', Cookies.get('accessToken')?.substring(0, 20) + '...');
    } else {
      console.error('❌ No accessToken in response!');
      console.log('Available keys in responseData:', Object.keys(responseData || {}));
    }
    
    if (responseData?.refreshToken) {
      console.log('Setting refreshToken:', responseData.refreshToken.substring(0, 20) + '...');
      Cookies.set('refreshToken', responseData.refreshToken, { expires: 7 }); // 7 days
      console.log('Refresh token saved, verification:', Cookies.get('refreshToken')?.substring(0, 20) + '...');
    } else {
      console.error('❌ No refreshToken in response!');
    }
    
    console.log('=== FINAL COOKIE STATE ===');
    console.log('All cookies (document.cookie):', document.cookie);
    console.log('AccessToken via js-cookie:', Cookies.get('accessToken') ? 'Present' : 'Missing');
    console.log('RefreshToken via js-cookie:', Cookies.get('refreshToken') ? 'Present' : 'Missing');
    
    return response.data;
  },
  logout: async () => {
    try {
      const response = await api.post('/auth/logout');
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
      return response.data;
    } catch (error) {
      // Even if API call fails, clear cookies
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
      throw error;
    }
  },
  forgotPassword: async (data: { email: string }) => {
    const response = await api.post('/auth/forgot-password', data);
    return response.data;
  },
  verifyOTP: async (data: { email: string; otp: string }) => {
    const response = await api.post('/auth/verify-otp', data);
    return response.data;
  },
  resetPassword: async (data: { email: string; otp: string; newPassword: string }) => {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
  },
};

export default api;