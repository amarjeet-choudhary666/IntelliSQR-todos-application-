"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.resetPassword = exports.verifyOTP = exports.forgotPassword = exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const user_1 = require("../models/user");
const log_1 = require("../models/log");
const apiError_1 = require("../utils/apiError");
const asyncHandler_1 = require("../utils/asyncHandler");
const jwt_1 = require("../utils/jwt");
const logError = async (message, user, stack) => {
    try {
        await log_1.Log.create({ message, level: 'error', user, stack });
    }
    catch (err) {
        console.error('Failed to log error:', err);
    }
};
exports.register = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        throw new apiError_1.ApiError(400, 'All fields are required');
    }
    const existingUser = await user_1.User.findOne({ email });
    if (existingUser) {
        throw new apiError_1.ApiError(409, 'User already exists');
    }
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const user = await user_1.User.create({
        name,
        email,
        password: hashedPassword,
    });
    const accessToken = (0, jwt_1.generateAccessToken)(user._id.toString());
    const refreshToken = (0, jwt_1.generateRefreshToken)(user._id.toString());
    console.log('=== REGISTER BACKEND ===');
    console.log('Generated accessToken:', accessToken.substring(0, 20) + '...');
    console.log('Generated refreshToken:', refreshToken.substring(0, 20) + '...');
    user.refreshToken = refreshToken;
    await user.save();
    console.log('Refresh token saved to database');
    res.cookie('accessToken', accessToken, {
        httpOnly: false,
        secure: false,
        maxAge: 40 * 60 * 1000,
        sameSite: 'lax'
    });
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: false,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: 'lax'
    });
    const responseData = {
        success: true,
        statusCode: 201,
        data: {
            user: { id: user._id, name: user.name, email: user.email },
            accessToken: accessToken,
            refreshToken: refreshToken,
        },
        message: 'User registered successfully'
    };
    console.log('Register response data:', JSON.stringify(responseData, null, 2));
    return res.status(201).json(responseData);
});
exports.login = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new apiError_1.ApiError(400, 'Email and password are required');
    }
    const user = await user_1.User.findOne({ email });
    if (!user) {
        throw new apiError_1.ApiError(401, 'Invalid credentials');
    }
    const isPasswordValid = await bcryptjs_1.default.compare(password, user.password);
    if (!isPasswordValid) {
        throw new apiError_1.ApiError(401, 'Invalid credentials');
    }
    const accessToken = (0, jwt_1.generateAccessToken)(user._id.toString());
    const refreshToken = (0, jwt_1.generateRefreshToken)(user._id.toString());
    if (!accessToken) {
        throw new apiError_1.ApiError(500, "failed to generate access token");
    }
    if (!refreshToken) {
        throw new apiError_1.ApiError(500, "failed to generate access token");
    }
    console.log('=== TOKENS GENERATED ===');
    console.log('accessToken:', accessToken);
    console.log('refreshToken:', refreshToken);
    console.log('accessToken type:', typeof accessToken);
    console.log('refreshToken type:', typeof refreshToken);
    user.refreshToken = refreshToken;
    await user.save();
    console.log('Refresh token saved to database');
    res.cookie('accessToken', accessToken, {
        httpOnly: false,
        secure: false,
        maxAge: 40 * 60 * 1000,
        sameSite: 'lax'
    });
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: false,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: 'lax'
    });
    console.log('Cookies set');
    const finalResponse = {
        success: true,
        statusCode: 200,
        data: {
            user: { id: user._id, name: user.name, email: user.email },
            accessToken: accessToken,
            refreshToken: refreshToken,
        },
        message: 'Login successful'
    };
    console.log('=== FINAL RESPONSE ===');
    console.log(JSON.stringify(finalResponse, null, 2));
    console.log('Has accessToken in response:', !!finalResponse.data.accessToken);
    console.log('Has refreshToken in response:', !!finalResponse.data.refreshToken);
    return res.status(200).json(finalResponse);
});
exports.forgotPassword = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { email } = req.body;
    if (!email) {
        throw new apiError_1.ApiError(400, 'Email is required');
    }
    const user = await user_1.User.findOne({ email });
    if (!user) {
        throw new apiError_1.ApiError(404, 'User not found');
    }
    const resetOTP = Math.floor(100000 + Math.random() * 900000).toString();
    const resetOTPExpiry = new Date(Date.now() + 10 * 60 * 1000);
    user.resetOTP = resetOTP;
    user.resetOTPExpiry = resetOTPExpiry;
    await user.save();
    console.log('=== OTP GENERATED ===');
    console.log('Email:', email);
    console.log('OTP:', resetOTP);
    console.log('Expires at:', resetOTPExpiry);
    const transporter = nodemailer_1.default.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Password Reset OTP - Todo App',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #4F46E5;">Password Reset Request</h2>
        <p>Hello ${user.name},</p>
        <p>You requested to reset your password. Use the OTP below to reset your password:</p>
        <div style="background-color: #F3F4F6; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
          <h1 style="color: #4F46E5; font-size: 36px; letter-spacing: 8px; margin: 0;">${resetOTP}</h1>
        </div>
        <p>This OTP will expire in 10 minutes.</p>
        <p>If you didn't request this, please ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 20px 0;">
        <p style="color: #6B7280; font-size: 12px;">Todo App - Task Management</p>
      </div>
    `,
    };
    try {
        await transporter.sendMail(mailOptions);
        console.log('OTP email sent successfully');
    }
    catch (error) {
        console.error('Failed to send OTP email:', error);
        await logError('Failed to send reset email', user._id.toString(), error.stack);
        throw new apiError_1.ApiError(500, 'Failed to send reset email');
    }
    res.json({
        success: true,
        statusCode: 200,
        data: {},
        message: 'OTP sent to your email'
    });
});
exports.verifyOTP = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { email, otp } = req.body;
    if (!email || !otp) {
        throw new apiError_1.ApiError(400, 'Email and OTP are required');
    }
    const user = await user_1.User.findOne({
        email,
        resetOTP: otp,
        resetOTPExpiry: { $gt: new Date() },
    });
    if (!user) {
        throw new apiError_1.ApiError(400, 'Invalid or expired OTP');
    }
    console.log('=== OTP VERIFIED ===');
    console.log('Email:', email);
    console.log('OTP:', otp);
    res.json({
        success: true,
        statusCode: 200,
        data: { email },
        message: 'OTP verified successfully'
    });
});
exports.resetPassword = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
        throw new apiError_1.ApiError(400, 'Email, OTP and new password are required');
    }
    const user = await user_1.User.findOne({
        email,
        resetOTP: otp,
        resetOTPExpiry: { $gt: new Date() },
    });
    if (!user) {
        throw new apiError_1.ApiError(400, 'Invalid or expired OTP');
    }
    const hashedPassword = await bcryptjs_1.default.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetOTP = undefined;
    user.resetOTPExpiry = undefined;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();
    console.log('=== PASSWORD RESET ===');
    console.log('Email:', email);
    console.log('Password reset successfully');
    res.json({
        success: true,
        statusCode: 200,
        data: {},
        message: 'Password reset successfully'
    });
});
exports.logout = (0, asyncHandler_1.asyncHandler)(async (req, res, next) => {
    const userId = req.userId;
    if (userId) {
        await user_1.User.findByIdAndUpdate(userId, { refreshToken: undefined });
    }
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    res.json({
        success: true,
        statusCode: 200,
        data: {},
        message: 'Logout successful'
    });
});
