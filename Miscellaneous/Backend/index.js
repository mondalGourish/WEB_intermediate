const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({extended:true}));//this line is added to get the data for post request as the get request data is automatically got through query strings but the post request is not got
app.use(express.json());//to get json format data for POST

app.get("/register",(req,res)=>{
    let{user, password} = req.query;
    res.send(`Standard GET response. Welcome ${user}`);
});

app.post("/register", (req,res)=>{
    let{user, password} = req.body;
    res.send(`Standard POST response. welcome ${user}`);
});

app.listen(port, ()=>{
    console.log(`Listening to port ${port}`);
});