export const checkServerFromClient= (req, res, next)=>{
    console.log("hello I'm server");
    next()

}