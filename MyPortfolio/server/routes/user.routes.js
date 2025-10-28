
import { Router } from 'express';
import {
  getUsers, getUserById, createUser,
  updateUser, deleteUserById, deleteAllUsers
} from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.js'; 

const router = Router();


router.get('/', protect, getUsers);


router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUserById);
router.delete('/', deleteAllUsers);

export default router;
