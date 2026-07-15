import express from 'express';
import bookRouter from './routers/books.route.js'
import usersRouter from './routers/users.route.js'

const app = express();

app.use(express.json());

app.use('/books',bookRouter);
app.use('/users',usersRouter);


 app.listen(5000,()=>{
    console.log('Server is running on port 5000');
 });



