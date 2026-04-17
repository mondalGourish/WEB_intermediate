const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

//this is a middleware,  for each incoming request this block of code is executed only,  the other parts are not executed
// app.use((req,res)=>{
//     res.send("I am a middleware");
// });

//so to overcome this we use next() inside middleware so that it can call the next part of the code to get executed
//these middleware always run irrespective of anything, if we give any wrong route then also it will run 
// app.use((req,res,next)=>{
//     console.log("I am a middleware1");
//     next(); //we can also write return next(); because after next if any code is written it can get executed but if we write return next(); then it is not possible in that case
// });
// app.use((req,res,next)=>{
//     console.log("I am a middleware2");
//     next();
// });


//middleware which is called for every request
// app.use((req,res,next)=>{
//     console.log("I am for everyone");
//     next();
// });


//logger middleware(to log information(example morgan middleware)
// app.use((req,res,next)=>{
//     //return the exact time
//     req.time = new Date(Date.now()).toString();
//     console.log(req.method,req.hostname, req.path,req.time);
//     next();
// });


//basically it is an example of whether to give access to a user on not, in simple words a simple example of authentication
const checkToken =  (req,res,next)=>{
    let {token} = req.query;
    if(token === "giveaccess"){
        next();
    }
    throw new ExpressError(401,"ACCESS DENIED");
};

app.get("/api", checkToken, (req,res)=>{
    res.send("data");
});

//random route
app.get("/random", (req,res)=>{
    res.send("This is a random page");
});

//home route
app.get("/",(req,res)=>{
    res.send("Hi, i am root");
});

//error route
app.get("/err", (req,res)=>{
    abcd=abcd;
});

app.get("/admin", (req,res)=>{
    throw new ExpressError(403,"Access to admin is Forbidden");
});


//error handling middleware
app.use((err,req,res,next)=>{
    let {status=500, message="Some error"} = err;
    res.status(status).send(message);
});

//default error from express
app.use((req,res)=>{
    res.send("Page not found!");
});

app.listen(8080,()=>{
    console.log("Listening to port 8080");
});