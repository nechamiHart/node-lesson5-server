
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import {limitRate,blockInDay} from './middlewares/simple.middleware.js';
import mainRouter from './routers/index.router.js'; 
import {notFoundErr,GeneralerrMdl} from './middlewares/error.middleware.js'

const app = express();

app.use(express.json());


app.use(cors());

app.use(morgan('dev'));

//משמש לאבטחת השרת מפני פגיעות ברשת
app.use(helmet())
//יכולה לגשת לשרת,מגן מניחושים של סיסמאות וכו ip מגביל את כמות הפעמים המקסימלית שכתובת
app.use(limitRate)


app.use('/api', mainRouter);

app.use(blockInDay([6,7]));

app.use(notFoundErr)

app.use(GeneralerrMdl)

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
