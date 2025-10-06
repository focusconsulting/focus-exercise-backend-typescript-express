import { Router } from 'express';
import { EmployeeController } from '../controllers/employeeController';

const router = Router();

router.get('/:id', EmployeeController.show);
router.patch('/:id', EmployeeController.update);

export default router;