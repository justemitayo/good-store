import express from 'express';
import verifyJWT from '../../middleware/verifyJWT';
import { CreateOrder } from '../../controller/orderController';

const orderRouter = express.Router();

orderRouter.route('/createOrder')
  .post(verifyJWT, CreateOrder)

export default orderRouter
