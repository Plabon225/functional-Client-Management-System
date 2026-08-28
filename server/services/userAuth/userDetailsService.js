const userDetailsService = async (email,dataModel) => {
    try {
        const data = await dataModel.findOne({email},{password:0,_id:0,__v:0});
        if (!data) return {status:"fail",message:"User not found",data:null};

        return {status:"success",data};
    } catch (err) {
        return {status:"fail",message:err.message,data:null};
    }
};

export default userDetailsService;