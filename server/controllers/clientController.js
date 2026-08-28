import ClientModel from "../models/ClientModel.js";
import createService from "../services/Common/createService.js";
import updateService from "../services/Common/updateService.js";
import listService from "../services/Common/listService.js";
import detailsByIDService from "../services/Common/detailsByIDService.js";
import deleteService from "../services/Common/deleteService.js";
import ProjectModel from "../models/ProjectModel.js";
import checkAssociateService from "../services/Common/checkAssociateService.js";

export const createClient = async (req,res) => {
    try {
        const result = await createService(req.body,ClientModel);

        return result.status === "fail"
            ? res.status(400).json(result)
            : res.status(201).json(result);

    } catch (err) {
        return res.status(500).json({status:"fail", message:err.message});
    }
};


export const UpdateClient = async (req,res) => {
    try {
        const id = req.params.id;
        const data = req.body;

        const result = await updateService(id,data,ClientModel);

        const statusCode = result.status === "fail" ? 400 : 200;

        return res.status(statusCode).json(result);

    } catch (error) {
        return res.status(500).json({status:"fail", message:error.message});
    }
};

export const ClientList = async (req,res) => {
    try {
        const pageNo = Number(req.query.pageNo) || 1;
        const perPage = Number(req.query.perPage) || 10;
        const searchKeyword = req.query.searchKeyword || "0";

        const searchArray = ["name","email","phone","company","status"];

        const result = await listService(
            pageNo,
            perPage,
            searchKeyword,
            searchArray,
            ClientModel
        );

        const statusCode = result.status === "fail" ? 400 : 200;

        return res.status(statusCode).json(result);

    } catch (error) {
        return res.status(500).json({status:"fail", message:error.message});
    }
};

export const ClientDetailsByID = async (req,res) => {
    try {
        const id = req.params.id;

        const result = await detailsByIDService(
            id,
            ClientModel
        );

        const statusCode = result.status === "fail" ? 400 : 200;
        return res.status(statusCode).json(result);

    } catch (error) {
        return res.status(500).json({status:"fail", message:error.message});
    }
};


export const DeleteClient = async (req,res) => {
    try {
        const id = req.params.id;

        const associateCheck = await checkAssociateService(id, ProjectModel, "clientId");

        if (associateCheck.status === "fail") {
            return res.status(400).json({status:"fail", message:"Client is already associated with a project"});
        }

        const result = await deleteService(id,ClientModel);

        const statusCode = result.status === "fail" ? 400 : 200;

        return res.status(statusCode).json(result);

    } catch (error) {
        return res.status(500).json({status:"fail", message:error.message
        });
    }
};