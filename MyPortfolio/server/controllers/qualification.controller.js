
import Qualification from '../models/qualification.model.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getQualifications = asyncHandler(async (req, res) => {
  res.json(await Qualification.find());
});

export const getQualificationById = asyncHandler(async (req, res) => {
  const item = await Qualification.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Qualification not found' });
  res.json(item);
});

export const createQualification = asyncHandler(async (req, res) => {
  const item = await Qualification.create(req.body);
  res.status(201).json(item);
});

export const updateQualification = asyncHandler(async (req, res) => {
  const item = await Qualification.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Qualification not found' });
  res.json(item);
});

export const deleteQualificationById = asyncHandler(async (req, res) => {
  const item = await Qualification.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Qualification not found' });
  res.json({ message: 'Qualification deleted' });
});

export const deleteAllQualifications = asyncHandler(async (req, res) => {
  await Qualification.deleteMany({});
  res.json({ message: 'All qualifications deleted' });
});
