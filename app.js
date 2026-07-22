
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import {limitRate} from './middlewares/simple.middleware.js';
import mainRouter from './routers/index.router.js'; // מייבאים רק את הקובץ המאחד

const app = express();

app.use(express.json());

app.use(blockInDay([6,7]));

app.use(cors());

app.use(morgan('dev'));

//משמש לאבטחת השרת מפני פגיעות ברשת
app.use(helmet())
//יכולה לגשת לשרת,מגן מניחושים של סיסמאות וכו ip מגביל את כמות הפעמים המקסימלית שכתובת
app.use(limitRate)


app.use('/api', mainRouter);

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
