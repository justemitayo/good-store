import express from 'express';
import { CreateOrder, getOrder } from '../../controller/orderController.js';
import verifyJWT from '../../middleware/verifyJWT.js';

const orderRouter = express.Router();

orderRouter.route('/createOrder')
  .post(verifyJWT, CreateOrder)

orderRouter.route('/order')
  .get(verifyJWT, getOrder)

export default orderRouter
