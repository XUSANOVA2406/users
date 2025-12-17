import express from "express"
import fs from "fs"
import users from "./users.json" assert { type: "json" }
import posts from "./posts.json" assert { type: "json" }

const app= express()
app.use(express.json())
let usersData= users
let postsData = posts
let userId =usersData.length+1
let postId= postsData.length+1

app.post("/users",(req,res)=>{
  const user={id:userId++,...req.body }
  usersData.push(user)
  fs.writeFileSync("./users.json",JSON.stringify(usersData,null,2))
  res.json(user)
})
app.get("/users/all",(req,res)=>{
  res.json(usersData)
})
app.get("/users/single/:id",(req,res)=>{
  res.json(usersData.find(u =>u.id==req.params.id))
})

app.get("/users",(req,res)=>{
  let result=usersData
  if (req.query.firstName)
    result=result.filter(u=>u.firstName==req.query.firstName)
  if (req.query.lastName)
    result =result.filter(u =>u.lastName==req.query.lastName)
  if (req.query.age)
    result= result.filter(u => u.age==req.query.age)
  res.json(result)
})

app.put("/users/:id",(req, res)=>{
  const user=usersData.find(u =>u.id==req.params.id)
  if (!user) return
  Object.assign(user, req.body)
  fs.writeFileSync("./users.json", JSON.stringify(usersData, null, 2))
  res.json(user)
})
app.delete("/users/:id",(req,res)=>{
  usersData=usersData.filter(u =>u.id!=req.params.id)
  fs.writeFileSync("./users.json",JSON.stringify(usersData,null,2))
  res.json(usersData)
})
app.post("/posts",(req,res)=>{
  const post = {id:postId++,...req.body }
  postsData.push(post)
  fs.writeFileSync("./posts.json",JSON.stringify(postsData, null, 2))
  res.json(post)
})

app.get("/posts/all",(req, res)=>{
  res.json(postsData)
})

app.get("/posts/single/:id",(req, res)=>{
  res.json(postsData.find(p => p.id==req.params.id))
})

app.get("/posts",(req,res)=>{
  let result=postsData

  if (req.query.title)
    result=result.filter(p =>p.title==req.query.title)

  if (req.query.description)
    result=result.filter(p=>p.description==req.query.description)
  res.json(result)
})

app.put("/posts/:id",(req,res)=>{
  const post = postsData.find(p=>p.id==req.params.id)
  if(!post) return

  Object.assign(post, req.body)
  fs.writeFileSync("./posts.json", JSON.stringify(postsData, null, 2))
  res.json(post)
})

app.delete("/posts/:id",(req, res)=>{
  postsData=postsData.filter(p=>p.id!=req.params.id)
  fs.writeFileSync("./posts.json", JSON.stringify(postsData, null, 2))
  res.json(postsData)
})

app.listen(3000,()=>{
  console.log("Server running on port 3000")
})


