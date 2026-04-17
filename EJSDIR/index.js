const express = require("express");
const app = express();
const path = require("path");

const port = 8080;

app.use(express.static(path.join(__dirname, "public/js")));
app.use(express.static(path.join(__dirname, "public/css")));

app.set("view engine", "ejs");
app.get("/", (req,res)=>{
    res.render("home.ejs");
});

app.get("/rollDice", (req,res)=>{
    let diceVal = Math.floor(Math.random()*6)+1;
    res.render("rollDice.ejs",{diceVal});
});

app.get("/ig/:username",(req,res)=>{
    //accessing the data which comes from the database
    let {username} = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
    if(data){
        res.render("instagram.ejs", {data});
    }else{
        res.render("error.ejs");
    }
});
app.listen(port, ()=>{
    console.log(`Listening on port ${port} `);
});