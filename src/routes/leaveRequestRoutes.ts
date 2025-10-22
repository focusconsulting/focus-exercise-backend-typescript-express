import { Router } from 'express';
import { LeaveRequestController } from '../controllers/leaveRequestController';

const router = Router();

router.post('/', LeaveRequestController.create);
router.get('/search', LeaveRequestController.search);
router.get('/:id', LeaveRequestController.show);

export default router;