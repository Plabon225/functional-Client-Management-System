import bcrypt from "bcrypt";

const passwordUpdateService = async (email, payload, dataModel) => {
    try {
        const { currentPassword, newPassword } = payload;
        const user = await dataModel.findOne({ email });

        if (!user) {
            return {status: "fail", message: "User not found"};
        }
        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return {status: "fail", message: "Current password is incorrect"};
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const result = await dataModel.updateOne(
            { email },
            {
                $set: {
                    password: hashedPassword
                }
            }
        );

        return {status: "success", message: "Password updated successfully", data: result};

    } catch (err) {
        return {status: "fail", message: err.message};
    }
};

export default passwordUpdateService;