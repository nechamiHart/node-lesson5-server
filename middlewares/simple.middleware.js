import rateLimit from 'express-rate-limit';


export const checkServerFromClient= (req, res, next)=>{
    console.log("hello I'm server");
    next()

}
export const limitRate =()=>{
    Ms:15*60*1000
    max:100;
}

