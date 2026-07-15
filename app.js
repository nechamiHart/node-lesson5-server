import express from 'express';
import {arrBooks} from './db.js';

const app = express();

app.use(express.json())

app.get('/books', (req, res) => {

  const page = parseInt(req.query.page, 10) || 1
  const limit= parseInt(req.query.limit) || 1
  const name = req.query.name || ''

  let result=arrBooks;

  if(name){

    result = arrBooks.filter(p => p.name === name);
  }

  result = result.slice((page - 1) * limit,((page - 1) * limit)+ limit)
       
  res.status(200).json({"page":page,"limit":limit,"book":result})

});

app.get('/books/:id',(req, res) => {

  const book = arrBooks.find ((b) => b.id == req.params.id);

  if(book){
    res.send(book);
  } 
  else{
    res.send(`Error:Book with ID ${req.params.id} not found`)
  }
});

app.post('/books', (req, res) => {
    arrBooks.push(req.body);
    res.send('Book added successfully');
});

app.delete('/books/:id',(req,res) =>{
    const book = arrBooks.find ((b) => b.id == req.params.id);
    if(!book){
        res.send(`Error:Book with ID ${req.params.id} not found`);
    }
    else{ const newbooks=arrBooks.filter((b) => b.id !=req.params.id);
    res.send(`Book with ID ${req.params.id} deleted successfully`);
}
})

app.patch('/books/:id',(req,res) => {
  const {id} = req.params;

  const bookId = arrBooks.findIndex(b => b.id === +id )
  
  if(bookId === -1 ){
      res.status(404).json({error:'book not found'})
  }
  else {
    arrBooks[bookId]=req.body
    res.json(arrBooks[bookId])
  }   
})

app.patch('/books/borow/:id',(req,res) => {

  const { id } = req.params;

  const {clientId=''} = req.query;

  console.log(req.query);

  const bookId = arrBooks.findIndex(b =>b.id === +id);
  if(bookId===-1){
    res.status(404).json({error: 'book not found'});
  }
  else{

  const curBook=arrBooks[bookId]

  if(curBook.isBorowed === true){
    res.status(400).json({error: 'the book is already borowed'})
  }
  else{

  curBook.isBorowed=true;

  if (!curBook.arrBorowes) {
      curBook.arrBorowes = [];
    }

  curBook.arrBorowes.push({"date": new Date(), "clientId":clientId})

  res.status(200).json({message: "Book borrowed successfully", book: curBook })
  }}
});

app.patch('/books/return/:id',(req,res)=>{
  const {id} =req.params

  const bookId = arrBooks.findIndex(b=>b.id === +id)

  if(bookId===-1){
    res.status(404).json({error:'book not found'})
  }
  else{
    arrBooks[bookId].isBorowed=false

    res.status(200).json({message:'The book was successfully returned!'})
  }


})


 app.listen(5000,()=>{
    console.log('Server is running on port 5000');
 })