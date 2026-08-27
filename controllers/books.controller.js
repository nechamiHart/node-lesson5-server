// 
import { Book } from "../models/book.model.js";
import arrUsers from "../users_db.js";

export const getAllBooks =async (req, res,next) => {
  try{
      // console.log("Entering getAllBooks")

      const page = parseInt(req.query.page, 10) || 1
      const limit= parseInt(req.query.limit) || 1
      const search = req.query.name || ''
      // console.log(`params:  page: ${page}, limit: ${limit}, name: ${name}`)

      // let result=arrBooks;
      let result= await Book.find({name:RegExp(search,'i')})
      .skip((page - 1) * limit)
      .limit(((page - 1) * limit)+ limit)


      res.status(200).json({"page":page,"limit":limit,"book":result})
    }catch(err){
          next({ status: 500, error: err, type: 'server error' })
    } 
};


export const getBookyById =async(req, res,next) => {
  try{
    const book = await Book.findById (req.params.id);

    if(book){
        res.status(200).json(book);
    } 
    else{
      next({error:new Error (`Book with ID ${req.params.id} not found`),
            type: 'not found ',
            status:404
            
      })
    }
  }catch(err){
          next({ status: 500, error: err, type: 'server error' })
  }
};

export const addBook = async (req, res,next) => {
  try{

     const newB = new Book(req.body);
     await newB.save()
    
     res.status(201).json(`Book added successfully\n book:${newB}`);
  }catch(err){
        next({ status: 500, error: err, type: 'server error' })
  }
};

export const updateBook = async (req,res,next) => {
  try{
    const {id} = req.params;

    const b = await Book.findByIdAndUpdate(id, req.body, { new: true })
    
    if(!b ){
            next({error:new Error ('Book not found'),
            type: 'not found ',
            status:404            
      })
    }
    else {
        res.json(b)
    }    
}catch(err){
            next({ status: 500, error: err, type: 'server error' })

}
};
//לא הוחלף לעבודה על מסד נתונים של מונגו
export const borrowBook = (req,res,next) => {
  try{
      const { id } = req.params;

      const {clientId=''} = req.query;

      const isClient = arrUsers.findIndex(u => u.code === +clientId)

      if(isClient===-1){
            next({error:new Error (`user with ${clientId} id is not found!`),
            type: 'not found ',
            status:404 
          })
      }
      else{

      console.log(req.query);

      const bookId = arrBooks.findIndex(b =>b.id === +id);
      if(bookId===-1){
            next({error:new Error ('book not found'),
                  type: 'not found ',
                  status:404
            
      })      }
      else{

      const curBook=arrBooks[bookId]

      if(curBook.isBorrowed === true){
            next({error:new Error ('the book is already borowed'),
            type: 'not found ',
            status:404           
        })
      }
      else{

        curBook.isBorrowed=true;

      if (!curBook.arrBorowes) {
                  curBook.arrBorowes = [];
            }
      curBook.arrBorowes.push({"date": req.currentDate, "clientId":clientId})

      res.status(200).json({message: "Book borrowed successfully", book: curBook })
      }}
}
    }catch(err){
            next({ status: 500, error: err, type: 'server error' })
  }
};
//כנ"ל
export const returnBook = (req,res,next)=>{
  try{
  const {id} =req.params

  const bookId = arrBooks.findIndex(b=>b.id === +id)

  if(bookId===-1){
    next({error:new Error ('book not found'),
            type: 'not found ',
            status:404     
      })
  }
  else{
    arrBooks[bookId].isBorrowed=false

    res.status(200).json({message:'The book was successfully returned!'})
  }
}catch(err){
        next({ status: 500, error: err, type: 'server error' })
  }
}


export const deleteBook = async (req, res,next) =>{
  try{
    const book = await Book.findByIdAndDelete (req.params.id);
    if(!book){
        next({error:new Error (`Book with ID ${req.params.id} not found`),
            type: 'not found ',
            status:404
      })
    }
    else{ 
      res.status(204).json({message:`Book with ID ${req.params.id} deleted successfully`});
      }
  }catch(err){
              next({ status: 500, error: err, type: 'server error' })

  } 
}

export const addPicture = (req,res,next) =>{
  try {
    if (!req.file) {
       next({error:new Error ('No file selected for upload'),
            type: 'not found ',
            status:400
      })
    }
    res.status(200).json({
      message: 'The file was uploaded successfully!',
      filename: req.file.filename,
      path: `/public/images/${req.file.filename}`
    });
  } catch (err) {
    next({ status: 500, error: err, type: 'server error'});
  }
};

