import Joi from 'joi'

export const addBookSchema= Joi.object({
         name: Joi.string().alphanum().min(3).max(30).required(),
         category: Joi.string().alpha().required(),
         price:Joi.number().positive().precision(2).required(), 
         isBorowed: Joi.boolean().default(false),
         arrBorowes: Joi.array().items(Joi.object({
                date: Joi.date(),
                clientId:Joi.number()
                }))
})

export const updateBookSchema= Joi.object({
    name: Joi.string().alphanum().min(3).max(30).optional(),
         category: Joi.string().optional(),
         price:Joi.number().positive().precision(2).optional(), 
         isBorowed: Joi.boolean().optional(),
         arrBorowes: Joi.array().optional()
})


export const borrowBookSchema = Joi.object({
    clientId: Joi.number().required()
})


///צריך לעשות סכמות לכל הפונקציות שמקבלות מהמשתמש כמו באדי 
// ואז לכתוב את שם הפונקציה ב ראוטר   -   router.post('/books', validateSchema(bookSchema), (req, res) => {
    