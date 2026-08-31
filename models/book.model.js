import { model, Schema } from "mongoose";

const bookSchema=new Schema({
    name : String,
    price : Number,
    categories: [String],
    isBorrow:Boolean,
    author:{
        authorName:String,
        authorPhon:Number,
        authorMail:String
    }
})  

export const Book =model('book',bookSchema)