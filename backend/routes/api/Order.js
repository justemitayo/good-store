import express from 'express';
import { CreateOrder } from '../../controller/orderController.js';
import verifyJWT from '../../middleware/verifyJWT.js';

const orderRouter = express.Router();

orderRouter.route('/createOrder')
  .post(verifyJWT, CreateOrder)

export default orderRouter
