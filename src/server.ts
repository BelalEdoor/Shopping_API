import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import authRouter from './handlers/auth';
import usersRouter from './handlers/users';
import productsRouter from './handlers/products';
import ordersRouter from './handlers/orders';

dotenv.config();
const app = express();
app.use(bodyParser.json());

app.get('/', (_req, res) => res.json({ok:true, msg:'Shopping API'}));

app.use('/auth', authRouter);
app.use('/users', usersRouter);
app.use('/products', productsRouter);
app.use('/orders', ordersRouter);

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server listening on ${port}`));
}

export default app;
