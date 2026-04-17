const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const crypto = require("crypto"); //for creating unique ids
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        id:crypto.randomUUID(),
        username:"Gourish",
        content: "eat"
    },
    {
        id:crypto.randomUUID(),
        username:"Akash",
        content: "sleep"
    },
    {
        id:crypto.randomUUID(),
        username:"Satya",
        content: "code"
    },
];
//gets the post and renders it on the page. Main route(index)
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});
//gets the data of the post from the form cerate in new.ejs
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});
//after getting the data it posts it on the home page that is the posts page
app.post("/posts",(req,res)=>{
    let {username,content} = req.body;
    let id = crypto.randomUUID();
    posts.push({id ,username,content});
    res.redirect("/posts");
});
//to get an id
app.get("/posts/:id",(req,res)=>{
    let {id} = req.params;
    
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs",{post});
 });
//to edit a post(patch)
app.patch("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
});
//to edit a post
app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs",{post});
});
//to delete a post
app.delete("/posts/:id", (req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});


app.listen(port,()=>{
    console.log(`Listening to port ${port}`);
});