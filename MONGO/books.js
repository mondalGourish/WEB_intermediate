const mongoose = require('mongoose');

main()
.then(() =>{
    console.log("Successful connection");
})
.catch(err => {
    console.log(err)
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}
const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,//same as the thing in SQL which is(something that is set to NOT NULL)
    },
    author:{
        type:String,
    },
    price:{
        type:Number,
    },
    discount:{
        type:Number,
        discount:0,
    },
    category:{
        type:String,
        enum:["fiction", "non-fiction"],
    },
});

const Book = mongoose.model("Book",bookSchema);

let book1 = new Book({
    title:"Missile man",
    author:"APJ abdul kalam",
    price: 600,
    category:"non-fiction",

});
book1.save()
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});