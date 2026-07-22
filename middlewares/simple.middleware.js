import rateLimit from 'express-rate-limit';


export const checkServerFromClient= (req, res, next)=>{
    console.log("hello I'm server");
    next()

}
export const limitRate =rateLimit({
    windowMs:15*60*1000,
    max:100
});

export const addDate = (req,res,next)=>{
    req.currentDate = new Date ();
    console.log(req.currentDate);
    next();
}

export const blockInDay = (days = []) => {

    const mdl = (req, res, next) => {

        const d = req.currentDate;

        if (days.includes(d.getDay()+ 1)) {
            if(d.getDay()+1===5){
                if(d.getHours()<12)
                    next()
            }
            else if(d.getHours()>22){
                        next()
            }
            res.status(403).json({ error: 'The site is not working now!!'})
        } 
        else {
            next()
        }
    };

    // 2. החזרת פונקציית המידלוואר
    return mdl;
};

