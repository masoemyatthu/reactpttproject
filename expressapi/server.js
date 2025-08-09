const express = require('express');
const cors = require('cors'); // Cross-Origin Resource Sharing
const {v4:uuidv4} = require('uuid')
const bodyParser = require('body-parser'); // Express Middleware
const app = express();
const PORT = 5000;



app.use(cors());
app.use(bodyParser.json());


let aboutUsDatas = {
  whyChooseUs:[
    {icon:"fa-solid fa-bolt",title:"Fast Delivery",desc:"Lorem Ipsum is simply dummy text of the printing and typesetting industry."},
    {icon:"fa-solid fa-lightbulb",title:"Creative Solutions",desc:"Lorem Ipsum is simply dummy text of the printing and typesetting industry."},
    {icon:"fa-solid fa-handshake",title:"Client Collaboration",desc:"Lorem Ipsum is simply dummy text of the printing and typesetting industry."}
  ],
  coreValues:[
    {title:"Integrity",desc:"Lorem Ipsum is simply dummy text of the printing and typesetting industry."},
    {title:"Innovation",desc:"Lorem Ipsum is simply dummy text of the printing and typesetting industry."},
    {title:"Customer Focus",desc:"Lorem Ipsum is simply dummy text of the printing and typesetting industry."},
    {title:"Excellence",desc:"Lorem Ipsum is simply dummy text of the printing and typesetting industry."},
  ]
};


// All 
// http://localhost:5000/api/aboutus
app.get("/api/aboutus",(req,res)=>{
  res.json(aboutUsDatas);
});

app.listen(PORT,()=>{
  console.log(`Express Server is running`);
});

// let todos = [
//   // {id:1,title:"Have to go",completed:false},
//   // {id:2,title:"Have to eat",completed:false},
//   // {id:3,title:"Have to shop",completed:false},
//   // {id:4,title:"Have to cook",completed:true},
//   // {id:5,title:"Have to visit",completed:true},
// ];

  
// // All Todos 
// // http://localhost:5000/api/todos
// app.get("/api/todos",(req,res)=>{
//   res.json(todos);
// });


// // Add New Todos 
// app.post("/api/todos",(req,res)=>{
//   const {title} = req.body;
//   const newtodo = {id:uuidv4(),title,completed:false};
//   todos.push(newtodo);
//   res.status(200).json(newtodo);
// });


// // Update Todo
// app.put("/api/todos/:id",(req,res)=>{
//   const {id} = req.params;
//   const {title,completed} = req.body;
//   todos = todos.map(todo => todo.id == id ? { ...todo , title,completed } : todo);
//   res.json({id,title,completed});

// });


// // Delete Todo 

// app.delete("/api/todos/:id",(req,res)=>{

//   // const {id} = req.params;

//   // const todo = todos.find(todo => todo.id == id);

//   // if(!todo){
//   //   return res.status(404).json({message:"User not found"});
//   // }

//   // todos = todos.filter(todo=> todo.id != id);
//   // res.status(204).send(); // successfully processed the 


//   // const {id} = req.params;

//   // const todoindex = todos.findIndex(todo => todo.id == id);

//   // if(todoindex === -1){
//   //   return res.status(404).json({message:"data not found"});
//   // }

//   // todos = todos.filter(todo => todo.id != id);
//   // res.status(204).send();


//   // const {id} = req.params;

//   // const todoindex = todos.findIndex(todo => todo.id == id);

//   // if(todoindex === -1){
//   //   return res.status(404).json({message:"data not found"});
//   // }

//   // todos.splice(todoindex,1);
//   // res.status(204).send();
  


//   try{

//     const {id} = req.params;

//     const todoindex = todos.findIndex(todo => todo.id == id);

//     if(todoindex === -1){
//       return res.status(404).json({message:"data not found"});
//     }

//     todos.splice(todoindex,1);
//     res.status(204).send();
//   }catch(e){
//     console.log(e,"error");
//   }

// });


// app.listen(PORT,()=>{
//   console.log(`Express Server is running`);
// });


// // 19PD 