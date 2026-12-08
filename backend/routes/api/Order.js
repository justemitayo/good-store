import express from 'express';
import { CreateOrder, getOrder, singleOrder } from '../../controller/orderController.js';
import verifyJWT from '../../middleware/verifyJWT.js';

const orderRouter = express.Router();

orderRouter.route('/createOrder')
  .post(verifyJWT, CreateOrder)

orderRouter.route('/order/:id')
  .get(verifyJWT, singleOrder)

orderRouter.route('/order')
  .get(verifyJWT, getOrder)

export default orderRouter
