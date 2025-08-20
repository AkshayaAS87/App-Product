const express=require('express')
const router=express.Router()
const addmodels= require('../models/addModels')
const jwt=require('jsonwebtoken')
router.use(express.json())


function verifyToken(req,res,next){
    let token=req.headers.token;
    try{
        if(!token) throw 'unauthorised access'
        let payload=jwt.verify(token,"secret")
        if(!payload) throw 'unauthorised access'
        next()
    }catch(error){
        res.json({message:error})

    }

}














router.get('/', async(req,res)=>{
    const product=await addmodels.find()
    res.json(product)
})

router.post('/add',verifyToken,async(req,res)=>{
    const newProduct=new addmodels(req.body)
    await newProduct.save()
    res.json(newProduct)
})

router.put('/update/:id',verifyToken,async(req,res)=>{
    try{
    const updateProduct=await addmodels.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )
res.json(updateProduct)
}
catch(err){
    console.log(err)
    res.status(401).send('cant be updated')
}
    
})

router.delete('/delete/:id',verifyToken,async(req,res)=>{
    await addmodels.findByIdAndDelete(req.params.id)
    res.send("product deleted successfully")
})

module.exports=router;