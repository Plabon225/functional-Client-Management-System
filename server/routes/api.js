import express from "express";
import * as UserController from "../controllers/userAuthController.js";
import * as ClientController from "../controllers/clientController.js";
import * as ProjectController from "../controllers/projectController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router=express.Router();

router.post("/registration",UserController.registration);
router.post("/login",UserController.login);
router.get("/deatils",authMiddleware,UserController.profileDetails);
router.put("/profileUpdate",authMiddleware,UserController.profileUpdate);
router.put("/passwordUpdate",authMiddleware,UserController.passwordUpdate);
router.post('/verifyEmail', UserController.verifyEmail);
router.post('/verifyOTP', UserController.verifyOTP);
router.put('/resetPassword', UserController.resetPassword);

//client
router.post("/createClient",authMiddleware,ClientController.createClient);
router.post("/updateClient/:id",authMiddleware,ClientController.UpdateClient);
router.get("/clientList",authMiddleware,ClientController.ClientList);
router.get("/clientDetailsById/:id",authMiddleware,ClientController.ClientDetailsByID);
router.delete("/deleteClient/:id",authMiddleware,ClientController.DeleteClient);

// project
router.post("/createProject",authMiddleware,ProjectController.CreateProject);
router.post("/updateProject/:id",authMiddleware,ProjectController.UpdateProject);
router.get("/projectList",authMiddleware,ProjectController.ProjectList);
router.get("/projectDetailsById/:id",authMiddleware,ProjectController.ProjectDetailsByID);
router.delete("/deleteProject/:id",authMiddleware,ProjectController.DeleteProject);

export default router;