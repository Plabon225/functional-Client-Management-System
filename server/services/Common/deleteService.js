const deleteService = async (id, dataModel) => {
    try {
        const result = await dataModel.deleteOne({
            _id: id
        });

        if (result.deletedCount === 0) {
            return {status: "fail", message: "Data not found"};
        }
        return {status: "success", message: "Deleted successfully"};

    } catch (error) {
        return {status: "fail", message: error.message};
    }
};

export default deleteService;