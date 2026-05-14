const mongoose=require('mongoose');
const productSchema=mongoose.Schema(
    {
        productId:String,
        productname:String,
        rating:Number
    }
)
const productData=mongoose.model('product',productSchema)
module.exports=productData;