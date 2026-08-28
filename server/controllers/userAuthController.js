import UsersModel from "../../server/models/UserModel.js";
import UserCreateService from "../../server/services/userAuth/userCreateService.js";
import userLoginService from "../services/userAuth/userLoginService.js";
import userDetailsService from "../services/userAuth/userDetailsService.js";
import userUpdateService from "../services/userAuth/userUpdateService.js";
import passwordUpdateService from "../services/userAuth/userPasswordUpdateService.js";
import userVerifyEmailService from "../services/userAuth/userVerifyEmailService.js";
import OTPModel from "../models/OtpModel.js";
import userVerifyOtpService from "../services/userAuth/userVerifyOtpService.js";
import resetPasswordService from "../services/userAuth/userResetService.js";

export const registration = async (req,res) => {
    try {
        const result = await UserCreateService(req.body,UsersModel);
        if (result.status === "fail") {
            const statusCode = result.data?.keyPattern ? 409 : 400;
            return res.status(statusCode).json(result);
        }
        return res.status(201).json(result);
    } catch (err) {
        return res.status(500).json({ status:"fail",message:err.message });
    }
};

export const login = async (req,res) => {
    try {
        const result = await userLoginService(req.body,UsersModel);

        const statusCode = result.status === "success" ? 200 : result.status === "unauthorized" ? 401 : 400;

        if (result.status === "success") {
            const userDetails = await userDetailsService(req.body.email,UsersModel);
            return res.status(200).json({status:"success",token:result.data,user:userDetails.data});
        }
        return res.status(statusCode).json(result);
    } catch (err) {
        return res.status(500).json({status:"fail",message:err.message});
    }
};


export const profileDetails = async (req, res) => {
    try {
        const email = req.user;
        const result = await userDetailsService(email, UsersModel);

        const statusCode = result.status === "success" ? 200 : 400;

        return res.status(statusCode).json(result);

    } catch (err) {
        return res.status(500).json({status: "fail", message: err.message});
    }
};

export const profileUpdate = async (req, res) => {
    try {
        const email = req.user;
        const updateData = req.body;
        const result = await userUpdateService(email, updateData, UsersModel);
        const statusCode = result.status === "success" ? 200 : 400;
        return res.status(statusCode).json(result);
    } catch (err) {
        return res.status(500).json({ status: "fail", message: err.message });
    }
};

export const passwordUpdate = async (req, res) => {
    try {
        const email = req.user;
        const updateData = req.body;
        const result = await passwordUpdateService(email, updateData, UsersModel);
        const statusCode = result.status === "success" ? 200 : 400;
        return res.status(statusCode).json(result);
    } catch (err) {
        return res.status(500).json({ status: "fail", message: err.message });
    }
};


export const verifyEmail = async (req, res) => {
    try {
        const email = req.body.email;
        if (!email) {
            return res.status(400).json({ status: "fail", message: "Email is required" });
        }
        const result = await userVerifyEmailService(email, UsersModel);
        const statusCode = result.status === "success" ? 200 : 400;
        return res.status(statusCode).json(result);
    } catch (err) {
        return res.status(500).json({ status: "fail", message: err.message });
    }
};


export const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const result = await userVerifyOtpService(email, otp, OTPModel);
        const statusCode = result.status === "success" ? 200 : 400;
        return res.status(statusCode).json(result);
    } catch (err) {
        return res.status(500).json({ status: "fail", message: err.message });
    }
};

export const resetPassword = async (req, res) => {
    try {
        const result = await resetPasswordService(req.body, UsersModel, OTPModel);

        const statusCode = result.status === "success" ? 200 : 400;
        return res.status(statusCode).json(result);

    } catch (err) {
        return res.status(500).json({ status: "fail", message: err.message });
    }
};
