const express = require("express");
const app = express();
//console.dir(app);

//listen for request
let port = 3000;
app.listen(port,()=>{
    console.log(`app listening on port ${port}`);
})
//to send any request
// app.use((req,res)=>{
//     console.log("Request received");
//     res.send("This ia basic response"); 
// })

//used .get to route to the particular pages
app.get("/",(req,res)=>{
    res.send("hello this is a root path");
});
app.get("/apple", (req,res)=>{
    res.send("This is an applepie path");
});
app.get("/orange", (req,res)=>{
    res.send("This is a orange path");
});
// app.get("/*", (req,res)=>{
//     res.send("page not exist");
// });

app.get("/:username/:id",(req,res)=>{
    let {username,id} = req.params;
    res.send(`Welcome to the page of @${username}`);
});
//query strings
app.get("/search", (req,res)=>{
    let {q} = req.query;
    res.send(`Search results for query ${q}`);
});