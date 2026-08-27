
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import multer from 'multer';
import {connectDB} from './config/env.js'

import {limitRate,blockInDay} from './middlewares/simple.middleware.js';
import mainRouter from './routers/index.router.js'; 
import {notFoundErr,GeneralerrMdl} from './middlewares/error.middleware.js'

const app = express();

connectDB();

app.use(express.json());

app.use(cors({origin: 'http://127.0.0.1:5500'}));

app.use(morgan('dev'));

//משמש לאבטחת השרת מפני פגיעות ברשת
app.use(helmet())
//יכולה לגשת לשרת,מגן מניחושים של סיסמאות וכו ip מגביל את כמות הפעמים המקסימלית שכתובת
app.use(limitRate)

app.use(blockInDay([6,7]));

app.use(express.static('public'));

app.use('/api', mainRouter);

app.use(notFoundErr)

app.use(GeneralerrMdl)

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
