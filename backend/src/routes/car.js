import {Router} from 'express';
 import createCar ,{getAll} from '../controller/car.js';
const router = Router();
router.post('/create',createCar);
router.post('/getAll',getAll);
export  default router;