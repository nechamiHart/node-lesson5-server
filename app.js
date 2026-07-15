
import express from 'express';
import mainRouter from './routers/index.router.js'; // מייבאים רק את הקובץ המאחד

const app = express();
app.use(express.json());

app.use('/api', mainRouter);

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
