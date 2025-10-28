import Project from "../models/project.model.js";

export const getProjects = async (req, res, next) => {
  try {
    const list = await Project.find().lean();
    res.json(list);
  } catch (e) { next(e); }
};

export const getProjectById = async (req, res, next) => {
  try {
    const doc = await Project.findById(req.params.id).lean();
    if (!doc) return res.sendStatus(404);
    res.json(doc);
  } catch (e) { next(e); }
};

export const createProject = async (req, res, next) => {
  try {
    const { title, description, completion } = req.body;
    const doc = await Project.create({ title, description, completion });
    res.status(201).json(doc);
  } catch (e) { next(e); }
};

export const updateProject = async (req, res, next) => {
  try {
    const { title, description, completion } = req.body;
    const doc = await Project.findByIdAndUpdate(
      req.params.id,
      { title, description, completion },
      { new: true, runValidators: true }
    ).lean();
    if (!doc) return res.sendStatus(404);
    res.json(doc);
  } catch (e) { next(e); }
};

export const deleteProjectById = async (req, res, next) => {
  try {
    const doc = await Project.findByIdAndDelete(req.params.id).lean();
    if (!doc) return res.sendStatus(404);
    res.sendStatus(204);
  } catch (e) { next(e); }
};

export const deleteAllProjects = async (req, res, next) => {
  try {
    await Project.deleteMany({});
    res.sendStatus(204);
  } catch (e) { next(e); }
};
