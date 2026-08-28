const createService = async (data, dataModel) => {
    try {
        const result = await dataModel.create(data);
        return {status: "success", data: result};

    } catch (error) {
        if (error.code === 11000) {
            return {status: "fail", message: "Duplicate entry not allowed"};
        }
        return {status: "fail", message: error.message};
    }
};

export default createService;