import jwt from 'jsonwebtoken';
import dotenv from "dotenv";

dotenv.config()

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'default_access_secret';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'default_refresh_secret';

export const generateAccessToken = (userId: string) => {
  try {
    return jwt.sign({userId}, ACCESS_TOKEN_SECRET, {expiresIn: "40m"})
  } catch (error) {
    console.error('Error generating access token:', error);
    throw error;
  }
}

export const generateRefreshToken = (userId: string) => {
  try {
    return jwt.sign({userId}, REFRESH_TOKEN_SECRET, {expiresIn: "7d"})
  } catch (error) {
    console.error('Error generating refresh token:', error);
    throw error;
  }
}


export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, ACCESS_TOKEN_SECRET)
}

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, REFRESH_TOKEN_SECRET)
}