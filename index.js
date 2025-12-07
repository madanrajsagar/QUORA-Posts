const express =require("express");
const app = express();
const port = 8080;

const path =require("path");
const {v4:uuidv4} =require("uuid");//v4 ,meance version 4 of creating these ids
const methodOverride =require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
//by above line our express app can now parse urlencoded data from the request body
app.set("view engine ","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));


let posts =[
    {
        id:uuidv4(),
        username:"mandanraj sagar",
        content :"I love coding...!"
    },
    {   
        id:uuidv4(),
        username:"Majeed shekh...",
        content :"i am a web developer...!"
    },  
   {
        id:uuidv4(),
        username:"RahulKumar...",
        content :"i got selected for my 1st interview...!"
    }
];

app.get("/posts",(req,res)=>{
    console.log("Server working well....");
    res.render("index.ejs",{posts});
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    let {username,content} =req.body;
    // in  post request al info comes in req.body
    let id = uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
});

app.get("/posts/:id",(req,res)=>{
    let {id} =req.params;
    let post = posts.find((p)=>p.id==id);
    res.render("show.ejs",{post});
});

app.patch("/posts/:id",(req,res)=>{
    let {id} =req.params;
  
    let newContent =req.body.content;
    let post = posts.find((p)=>p.id==id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res)=>{
    let {id} =req.params;
    let post = posts.find((p)=>p.id==id);
    res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req,res)=>{
    let id =req.params.id;
    posts = posts.filter((p)=>p.id!==id);
     res.redirect("/posts");
});
app.listen(port,()=>{ 
    console.log(`Server is running on http://localhost:${port}`);
});