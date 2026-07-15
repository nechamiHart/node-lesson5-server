import express from 'express';
import {books} from './db.js';

const app = express();

app.get('/books', (req, res) => {
    res.send(books);
});

app.get('/books/:id',(req, res) => {

  const book = books.find ((b) => b.id == req.params.id);

  if(book){
    res.send(book);
  } 
  else{
    res.send(`Error:Book with ID ${req.params.id} not found`)
  }
});

app.post('/books', (req, res) => {
    books.push(req.body);
    res.send('Book added successfully');
});

app.delete('/books/:id',(req,res) =>{
    const book = books.find ((b) => b.id == req.params.id);
    if(!book){
        res.send(`Error:Book with ID ${req.params.id} not found`);
    }
    else{ const newbooks=books.filter((b) => b.id !=req.params.id);
    res.send(`Book with ID ${req.params.id} deleted successfully`);
}
   
})
 app.listen(5000,()=>{
    console.log('Server is running on port 5000');
 })