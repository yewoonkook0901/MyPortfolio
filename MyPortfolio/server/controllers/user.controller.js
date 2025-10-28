import User from '../models/user.model.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getUsers = asyncHandler(async (req, res) => {
  const list = await User.find();
  res.json(list);
});

export const getUserById = asyncHandler(async (req, res) => {
  const item = await User.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'User not found' });
  res.json(item);
});

export const createUser = asyncHandler(async (req, res) => {
  const item = await User.create(req.body);
  res.status(201).json(item);
});

export const updateUser = asyncHandler(async (req, res) => {
  const item = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'User not found' });
  res.json(item);
});

export const deleteUserById = asyncHandler(async (req, res) => {
  const item = await User.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted' });
});

export const deleteAllUsers = asyncHandler(async (_req, res) => {
  await User.deleteMany({});
  res.json({ message: 'All users deleted' });
});
