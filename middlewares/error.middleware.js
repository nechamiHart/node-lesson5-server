/**
 * מידלוואר שמקבל 4 פרמטרים
 * נועד לטיפול בשגיאות
 * @param {{ status?: number, error: Error, type?: string }} err נתוני השגיאה
 * @param {import("express").Request} req נתוני הבקשה
 * @param {import("express").Response} res נתוני התגובה
 * @param {import("express").NextFunction} next פונקציה למעבר למידלוואר הבא
 */
export const GeneralerrMdl = (err,req,res,next) =>{
    const {status=500,type = 'server error' }=err;
 
    const objErr = {
        type: err.type,
        message: err.error?.message ||err.message,
        stack: err.error?.stack || err.stack,
    }
    res.status(status).json({error: objErr});
}

export const notFoundErr = (req,res,next)=>{
    const objErr = {
        type:'not found',
        message: "Route not found!"    
    }
    res.status(404).json({err:objErr});

}