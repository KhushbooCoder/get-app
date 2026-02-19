const express = require('express');
const { request } = require('node:http');
const app= express();
app.use(express.json());

let users=[
 { id: 1, name: "Ram", age: 18, address: "Sonho" },
{ id: 2, name: "Ritik", age: 16, address: "Amnour" },
{ id: 3, name: "Visal", age: 17, address: "Lachhi" },
{ id: 4, name: "Amit", age: 19, address: "Patna" },
{ id: 5, name: "Sohan", age: 20, address: "Chapra" },
{ id: 6, name: "Karan", age: 18, address: "Siwan" }
]

//get

app.get('/users',(request,response)=>{
  response.status(200).json(
    {message: "fetch data succesfully", usersData: users})
});

//get by id

app.get('/user/:id',(request,response)=>{
  const userId=parseInt(request.params.id)
  const user=users.find(user=>user.id===userId);
  if(!user){
      response.status(404).json({
    message:"user Not Found",
  })
  }
  else{
response.status(201).json({
    message:"Fetch Data Successfully",
    usersData:user
  })
  }
});

//Get By Name

app.get('/user/name/:name',(request,response)=>{
const userName=request.params.name;
const user =users.find(user=>user.name===userName);

if(!user){
    response.status(404).json({
        message:"User No found",
    })
}
else{
    response.status(201).json({
        message:"fatch data Successfully",
        usersData:user
    })
}
})

// Add new user

  app.post('/addnewuser',(request,response)=>{
    const user=request.body;
    users.push(user);

    response.status(201).json({
      message: "New user added succesfully",
      newUser: user
    });
  });

  // patch

  app.patch('/ChangeUserName/:id', (request,response)=>{
  const id=parseInt(request.params.id);
  const user=users.find(user=>user.id===id);
  
  if(!user){
    response.status(404).json({message:"User not found"});
  }

  if(request.body.name){
    user.name=request.body.name }

    response.status(201).json({
      message: "User Update successfully", user: user
    });
});

//put

app.put('/updateUser/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, age, address } = req.body;
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        res.json({ message: "User not found" });
    }
    users[index] = { id, name, age, address };


    res.json({
        message: "User Update successfully",
        user: users[index]
    });
});


//delate user

app.delete('/deleteuser/:id', (req, res) => {
  const userId = parseInt(req.params.id);  

  const userIndex = users.findIndex(user => user.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ message: "user not found!" });
  }

  const deleteduser = users.splice(userIndex, 1); 

  res.json({
    message: "user deleted successfully!",
    deletedData: deleteduser[0]
  });
});

app.listen(3000,()=>{
    console.log("server is running....");
})