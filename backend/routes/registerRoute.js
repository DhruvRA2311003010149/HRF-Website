const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');

router.post('/',async (req,res)=>{
    try{
        const {name,mail,phone,hear}=req.body;

        const newEntry=new Registration({name,mail,phone,hear});
        await newEntry.save();
        res.status(201).json({message: "Sucessfully registered"});
    }catch(err){
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
})

module.export=router;