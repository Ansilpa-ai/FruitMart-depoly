const mongoose = require('mongoose')
const productSchema = new mongoose.Schema({
    productname:{type:String},
    price:{type:String},
    quantity:{type:String},
    image:{type:Array}
},{timeseries:true})

const productModel = new mongoose.model('product_table',productSchema)

module.exports = productModel