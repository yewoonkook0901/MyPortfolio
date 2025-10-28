
import { Router } from 'express';
import {
  getContacts, getContactById, createContact,
  updateContact, deleteContactById, deleteAllContacts
} from '../controllers/contact.controller.js';

const router = Router();

router.get('/', getContacts);
router.get('/:id', getContactById);
router.post('/', createContact);
router.put('/:id', updateContact);
router.delete('/:id', deleteContactById);
router.delete('/', deleteAllContacts);

export default router;
