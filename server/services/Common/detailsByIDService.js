const detailsService = async (id,dataModel,populate = []) => {
    try {
        let query = id ? dataModel.findOne({_id:id}) : dataModel.findOne({});

        if (Array.isArray(populate) && populate.length > 0) {
            populate.forEach((item) => {
                query = query.populate(item);
            });
        }

        const data = await query.lean();

        if (!data) {
            return {status:"fail",message:"Data not found"};
        }

        return {status:"success",data};
    } catch (error) {
        return {status:"fail",message:error.message};
    }
};

export default detailsService;