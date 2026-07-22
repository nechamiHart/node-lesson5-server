import  arrBooks from "../book_db.js";
import arrUsers from "../users_db.js";

export const getAllBooks = (req, res) => {
  console.log("Entering getAllBooks")

  const page = parseInt(req.query.page, 10) || 1
  const limit= parseInt(req.query.limit) || 1
  const name = req.query.name || ''
  console.log(`params:  page ${page}, limit: ${limit}, name: ${name}`)

  let result=arrBooks;

  if(name){

    result = arrBooks.filter(p => p.name === name);
  }

  result = result.slice((page - 1) * limit,((page - 1) * limit)+ limit)
       
  res.status(200).json({"page":page,"limit":limit,"book":result})
};


export const getBookyById =(req, res) => {

  const book = arrBooks.find ((b) => b.id == req.params.id);

  if(book){
    res.send(book);
  } 
  else{
    res.status(404).send(`Error:Book with ID ${req.params.id} not found`)
  }
};

export const addBook =  (req, res) => {
    arrBooks.push(req.body);
    res.status(201).send(`Book added successfully\n booook:${req.body}`);
};

export const updateBook = (req,res) => {
  const {id} = req.params;

  const bookId = arrBooks.findIndex(b => b.id === +id )
  
  if(bookId === -1 ){
      res.status(404).json({error:'book not found'})
  }
  else {
    arrBooks[bookId]=req.body
    res.json(arrBooks[bookId])
  }   
};

export const borrowBook = (req,res) => {

  const { id } = req.params;

  const {clientId=''} = req.query;

  const isClient = arrUsers.findIndex(u => u.code === +clientId)

  if(isClient===-1){
    res.status(404).json({error: `user with ${clientId} id is not found!`})
  }
  else{

  console.log(req.query);

  const bookId = arrBooks.findIndex(b =>b.id === +id);
  if(bookId===-1){
    res.status(404).json({error: 'book not found'});
  }
  else{

  const curBook=arrBooks[bookId]

  if(curBook.isBorrowed === true){
    res.status(400).json({error: 'the book is already borowed'})
  }
  else{

  curBook.isBorrowed=true;

  if (!curBook.arrBorowes) {
      curBook.arrBorowes = [];
    }

  curBook.arrBorowes.push({"date": new Date(), "clientId":clientId})

  res.status(200).json({message: "Book borrowed successfully", book: curBook })
  }}
}
};

export const returnBook = (req,res)=>{
  const {id} =req.params

  const bookId = arrBooks.findIndex(b=>b.id === +id)

  if(bookId===-1){
    res.status(404).json({error:'book not found'})
  }
  else{
    arrBooks[bookId].isBorrowed=false

    res.status(200).json({message:'The book was successfully returned!'})
  }
};

export const deleteBook = (req, res) =>{
    const book = arrBooks.find ((b) => b.id == req.params.id);
    if(!book){
        res.status(404).send(`Error:Book with ID ${req.params.id} not found`);
    }
    else{ 
      const newbooks=arrBooks.filter((b) => b.id !=req.params.id);
      res.status(204).send(`Book with ID ${req.params.id} deleted successfully`);
}
}
