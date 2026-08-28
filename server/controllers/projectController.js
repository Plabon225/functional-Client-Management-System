import ProjectModel from "../../server/models/ProjectModel.js";
import createService from "../services/Common/createService.js";
import updateService from "../services/Common/updateService.js";
import listService from "../services/Common/listService.js";
import detailsByIDService from "../services/Common/detailsByIDService.js";
import deleteService from "../services/Common/deleteService.js";

export const CreateProject = async (req,res) => {
    try {
        const result = await createService(req.body,ProjectModel);

        return result.status === "fail"
            ? res.status(400).json(result)
            : res.status(201).json(result);

    } catch (err) {
        return res.status(500).json({
            status:"fail",
            message:err.message
        });
    }
};


export const UpdateProject = async (req,res) => {
    try {
        const id = req.params.id;
        const data = req.body;

        const result = await updateService(id,data,ProjectModel);

        const statusCode = result.status === "fail" ? 400 : 200;

        return res.status(statusCode).json(result);

    } catch (error) {
        return res.status(500).json({
            status:"fail",
            message:error.message
        });
    }
};


export const ProjectList = async (req,res) => {
    try {
        const pageNo = Number(req.query.pageNo) || 1;
        const perPage = Number(req.query.perPage) || 10;
        const searchKeyword = req.query.searchKeyword || "0";

        const joinStages = [
            {
                $lookup:{
                    from:"clients",
                    localField:"clientId",
                    foreignField:"_id",
                    as:"client"
                }
            }
        ];

        const searchArray = ["name","status","client.name"];

        const result = await listService(
            pageNo,
            perPage,
            searchKeyword,
            searchArray,
            ProjectModel,
            joinStages
        );

        const statusCode = result.status === "fail" ? 400 : 200;

        return res.status(statusCode).json(result);

    } catch (error) {
        return res.status(500).json({
            status:"fail",
            message:error.message
        });
    }
};


export const ProjectDetailsByID = async (req,res) => {
    try {
        const id = req.params.id;

        const result = await detailsByIDService(
            id,
            ProjectModel,
            [
                {path:"client",select:"name email phone company"}
            ]
        );

        const statusCode = result.status === "fail" ? 400 : 200;

        return res.status(statusCode).json(result);

    } catch (error) {
        return res.status(500).json({
            status:"fail",
            message:error.message
        });
    }
};


export const DeleteProject = async (req,res) => {
    try {
        const id = req.params.id;

        const result = await deleteService(id,ProjectModel);
        const statusCode = result.status === "fail" ? 400 : 200;

        return res.status(statusCode).json(result);

    } catch (error) {
        return res.status(500).json({
            status:"fail",
            message:error.message
        });
    }
};