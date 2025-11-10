const userModel = require('../Model/UserModel')
const productModel = require('../Model/ProductModel')
const cartModel = require('../Model/CartModel')
const bcrypt = require('bcrypt')
const path = require('path')

const RegUser = async(req,res)=>{
    try{
        const {username,email,password} = req.body
        const userExist = await userModel.findOne({email:email})
        if(userExist){
            res.json("UserExist")
        }
        else{
            const salt = 10
            const hashpassword = await bcrypt.hash(password,salt)
            const user = await new userModel({
                username,
                email,
                password:hashpassword,
                role:"user"
            })
            user.save()
            console.log(user)
            res.json("User Added Successfully")
        }
    }
    catch(err){
      console.log("Error",err)
    }
}

const Login = async(req,res)=>{
    try{
        const {email,password} = req.body
        const user = await userModel.findOne({email:email})
        
        if(user){
            if ( await bcrypt.compare(String(password),String(user.password))){
                res.json({msg:"Login Successful",role:user.role,status:200,id:user._id})
                 console.log("User found:",user)
            }
            else{
                res.json({msg:"Wrong Password",status:400})
            }
        }
        else{
            console.log("No user found")
        }
    }
    catch(err){
        console.log("Error",err)
    }
}

const addProduct = (req,res)=>{
    try{
    const {productname,price,quantity} = req.body
    const image = req.files.map((file)=>file.path)
    const product = new productModel({
        productname,
        price,
        quantity,
        image
    })
    product.save()
    console.log(product)
    res.json("Product Added Successfully")
    }
    catch(err){
     console.log("Error",err)
    }
}

const viewProduct = async(req,res) =>{
    try{
        const product = await productModel.find({})
        res.json(product)
    }
    catch(err){
        console.log("Error",err)
        res.json("No view")
    }
}

const deleteProduct = async(req,res)=>{
    try{
    const id = req.headers._id
    await productModel.deleteOne({_id:id})
    res.json("Product Deleted")
    }
    catch(err){
      console.log("Error",err)
    }
}
 
const editProduct = async(req,res)=>{
    try{
     const id = req.params.id
     const product = await productModel.findOne({_id:id})
     res.json(product)
     console.log(product)
     console.log(id)
    }
    catch(err){
     console.log("Error",err)
    }
}

const updateProduct = async(req,res)=>{
    try{
     const id = req.params.id
     const {price,quantity} = req.body
     await productModel.updateOne({_id:id},{price,quantity})
     res.json("Product Updated")
    }
    catch(err){
        console.log("Error",err)
    }
}

const addCart = async(req,res)=>{
    const {userId,productId,quantity} = req.body
    try{
    let cart = await cartModel.findOne({userId:userId})
    console.log(cart)
    if(cart){
        const itemIndex = cart.Items.findIndex((item)=>item.productId==productId)
        if(itemIndex > -1){
            cart.Items[itemIndex].quantity+=quantity
        }
        else{
            cart.Items.push({productId,quantity})
        }
        await cart.save()
        return res.status(200).json("Added to Existing Cart")
    }
    else{
        cart = new cartModel({
            userId,
            Items:[{
                productId,
                quantity
            }]
        });
        await cart.save()
        return res.status(200).json("Added to NewCart")
    }
    }
    catch(err){
      console.log("Error",err)
      return res.status(400).json("Not added due to an error")
    }
}

const viewCart = async(req,res) =>{
    const userId = req.params.id
    console.log(userId)
    try{
     const cart = await cartModel.findOne({userId:userId})
     .populate('Items.productId')
     if(!cart){
        res.json("Cart is empty")
     }
     else{
        res.json(cart)
     }
    }
    catch(err){
      console.log("Error",err)
      res.json("Cart error")
    }
}

module.exports = {RegUser,Login,addProduct,viewProduct,deleteProduct,editProduct,updateProduct,addCart,viewCart}