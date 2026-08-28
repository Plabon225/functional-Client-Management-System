import {sendEmailUtility} from "../../utils/sendEmailUtility.js";
import OTPModel from "../../models/OtpModel.js";

const userVerifyEmailService = async (email,dataModel) => {
    try {
        const otpCode = String(Math.floor(100000+Math.random()*900000));
        const user = await dataModel.findOne({email});

        if (!user) {
            return {status:"fail",message:"No User Found"};
        }

        const recentOtp = await OTPModel.findOne({email});
        if (recentOtp) {
            const seconds = (Date.now()-recentOtp.createdDate.getTime())/1000;

            if (seconds<60) {
                return {status:"fail",message:`Please wait ${60-Math.floor(seconds)} seconds`};
            }
        }

        await OTPModel.deleteMany({email});

        await OTPModel.create({
            email,
            otp:otpCode,
            status:0
        });

        const emailResponse = await sendEmailUtility(
            email, `Your PIN Code is = ${otpCode}`, "CMS PIN Verification"
        );

        return {status:"success",data:emailResponse};
    } catch (err) {
        return {status:"fail",message:err.message};
    }
};

export default userVerifyEmailService;