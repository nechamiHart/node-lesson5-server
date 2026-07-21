import  arrBooks from "../book_db.js";
import arrUsers from "../users_db.js";
 
export const logUp = (req,res)=>{
console.log("Request body:", req.body); // תראה אם מגיע גוף לבקשה
    if(arrUsers.some(u => u.name == req.body?.name)){
       res.status(409).json({ error: 'name is already exist!' });
    }
    else{   
     req.body.code = Math.floor(Math.random() * 100);
        arrUsers.push(req.body);
        res.status(201).json(req.body);
    }
}

export const logIn = (req,res)=>{

    const isExist = arrUsers.find(u => u.code === +req.params.code)

    if(isExist){
        res.status(200).json({msg:'You have successfully logged in'})
    }

    else{
        res.status(404).json({error:'the code not found!'})
    }

}

export const getAllUsers = (req,res)=>{
    res.status(200).json(arrUsers);
}