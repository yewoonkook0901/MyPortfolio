
import Contact from '../models/contact.model.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getContacts = asyncHandler(async (req, res) => {
  const data = await Contact.find();
  res.json(data);
});

export const getContactById = asyncHandler(async (req, res) => {
  const item = await Contact.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Contact not found' });
  res.json(item);
});

export const createContact = asyncHandler(async (req, res) => {
  const item = await Contact.create(req.body);
  res.status(201).json(item);
});

export const updateContact = asyncHandler(async (req, res) => {
  const item = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Contact not found' });
  res.json(item);
});

export const deleteContactById = asyncHandler(async (req, res) => {
  const item = await Contact.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Contact not found' });
  res.json({ message: 'Contact deleted' });
});

export const deleteAllContacts = asyncHandler(async (req, res) => {
  await Contact.deleteMany({});
  res.json({ message: 'All contacts deleted' });
});
