const mongoose = require('mongoose');

main()
.then(() =>{
    console.log("Successful connection");
})
.catch(err => {
    console.log(err)
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}
//schema of the database
const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});
//model of the schema
 const User = mongoose.model("User", userSchema);
//to create the user in db
// const user1 = new User({
//     name:"Gourish", 
//     email:"abc@gmail.com", 
//     age:22
// });
//user1.save();

// const user2 = new User({
//     name:"satya", 
//     email:"satya@gmail.com", 
//     age:22
// });
// user2.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

// User.insertMany([
//     {name:"tony",age:50},
//     {name:"peter",age:30},
//     {name:"bruce",age:55},
// ]).then((res)=>{
//     console.log(res);
// });

//find the user
// User.findById('698d7ee187ab3bbea5d6006c')
// .then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

//update
// User.findByIdAndUpdate('698d7ee187ab3bbea5d6006e',{age:60},{new:true})
// .then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

//delete
User.deleteMany({age:50})
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});