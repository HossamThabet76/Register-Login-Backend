const express=require('express')
const bcript=require('bcrypt')

const app=express()
const port = 3000

const users=[]

app.use(express.json())


app.post("/register",async(req,res)=>{
    try{
        const {email,password}=req.body
        const findData=users.find(data=>email==data.email)
        if(findData){
            res.status(400).send("wrong email or password")
        }
        const passwordHash=await bcript.hash(password,10)
        users.push({email,password:passwordHash})
        res.status(201).send("successfully")
    }catch(err){
        res.status(500).send({message:err.message})
    }
})

app.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body
        const findData=users.find(data=>email==data.email)
        if(!findData){
            res.status(500).send("wrong email or password")
        }
        const passwordMatch=await bcript.compare(password,findData.password)
        if(passwordMatch){
            res.status(201).send("logged in successfully")
        }
        else{
            res.status(500).send("wrong email or password")
        }
    }catch{
        res.status(500).send({message:err.message})
    }
})

app.listen(port,()=>{
    console.log('run')
})