import express from 'express';

 const app = express((req,res)=>{
    res.end('Hello World');
 })

 app.listen(5000)