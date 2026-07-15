import {Router} from "express";
import {arrUsers} from "../users_db.js"
import { arrBooks } from "../db";

const router=Router();

//קבלת מערך הספרים לפי עמוד, גבול, ושם
router.get('/', (req, res) => {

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
//קבלת ספר ספציפי לפי id
router.get('/:id',(req, res) => {

  const book = arrBooks.find ((b) => b.id == req.params.id);

  if(book){
    res.send(book);
  } 
  else{
    res.send(`Error:Book with ID ${req.params.id} not found`)
  }
});

//הוספת ספר חדש
router.post('/', (req, res) => {
    arrBooks.push(req.body);
    res.send('Book added successfully');
});



//ואוביקט עם הפרטים חוץ מפרטי השאלה id עדכון ספר לפי 
router.put('/:id',(req,res) => {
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

//השאלה
router.patch('/borow/:id',(req,res) => {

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
}
});

//החזרה
router.patch('/return/:id',(req,res)=>{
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


//מחיקת ספר לפי אידי
router.delete('/:id',(req,res) =>{
    const book = arrBooks.find ((b) => b.id == req.params.id);
    if(!book){
        res.send(`Error:Book with ID ${req.params.id} not found`);
    }
    else{ const newbooks=arrBooks.filter((b) => b.id !=req.params.id);
    res.send(`Book with ID ${req.params.id} deleted successfully`);
}
})

export default router;





