import express from 'express';
import { sequelize } from './src/config/db.js';
import userRoutes from './src/routes/user.routes.js';
import morgan from 'morgan';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

await sequelize.sync({alter: true});

app.use('/user', userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});