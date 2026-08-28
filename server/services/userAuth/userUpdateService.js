const userUpdateService = async (email, updateData, dataModel) => {
    try {
        const payload = { ...updateData };

        delete payload.email;
        delete payload.password;
        delete payload.currentPassword;
        delete payload.newPassword;

        // user check
        const user = await dataModel.findOne({ email });

        if (!user) {
            return {status: "fail", message: "User not found"};
        }

        // only profile update
        const result = await dataModel.updateOne(
            { email },
            { $set: payload }
        );

        return {status: "success", data: result};

    } catch (err) {
        return {status: "fail", message: err.message};
    }
};

export default userUpdateService;
