import  arrBooks from "../book_db.js";
import arrUsers from "../users_db.js";
 
export const logUp = (req,res,next)=>{
    try{
        console.log("Request body:", req.body); // תראה אם מגיע גוף לבקשה
            if(arrUsers.some(u => u.name == req.body?.name)){
              next({error:new Error ('name is already exist!'),
                    type: 'conflict ',
                    status:409 
                    })
            }
            else{   
                req.body.code = Math.floor(Math.random() * 100);
                arrUsers.push(req.body);
                res.status(201).json(req.body);
                }
    }catch(err){
            next({ status: 500, error: err, type: 'server error' })
    }
}

export const logIn = (req,res,next)=>{
    try{

    const isExist = arrUsers.find(u => u.code === +req.params.code)

    if(isExist){
        res.status(200).json({msg:'You have successfully logged in'})
    }

    else{
        next({error:new Error (`The user with code ${req.params.code} not found`),
            type: 'not found!',
            status:404
            
      })
    }
    }catch(err){
        next({ status: 500, error: err, type: 'server error' })
    }

}

export const getAllUsers = (req,res,next)=>{
    try{
    res.status(200).json(arrUsers);
    }catch(err){
        next({status:500,error:err,type:'server error'})
    }
}