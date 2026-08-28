const notFoundMiddleware=(req,res,next)=>{
    res.status(404).json({
        status:"fail",
        data:"Route Not Found"
    });
};

export default notFoundMiddleware;