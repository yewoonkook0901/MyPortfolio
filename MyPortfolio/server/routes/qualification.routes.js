import { Router } from 'express';
import {
  getQualifications,
  getQualificationById,
  createQualification,
  updateQualification,
  deleteQualificationById,
  deleteAllQualifications
} from '../controllers/qualification.controller.js';

const router = Router();

router.get('/', getQualifications);
router.get('/:id', getQualificationById);
router.post('/', createQualification);
router.put('/:id', updateQualification);
router.delete('/:id', deleteQualificationById);
router.delete('/', deleteAllQualifications);

export default router;
