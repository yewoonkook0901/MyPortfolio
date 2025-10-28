import { Router } from "express";
import {
  getProjects, getProjectById, createProject,
  updateProject, deleteProjectById, deleteAllProjects
} from "../controllers/project.controller.js";

const router = Router();

router.get("/", getProjects);
router.get("/:id", getProjectById);
router.post("/", createProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProjectById);
router.delete("/", deleteAllProjects);

export default router;
