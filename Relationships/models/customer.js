const mongoose = require('mongoose');
const {Schema} = mongoose;

main()
.then(()=> console.log("Connection Successful"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}

const orderSchema = new Schema({
    item : String,
    price : Number,
});

const customerSchema = new Schema({
    name : String,
    orders : [
        {
           type: Schema.Types.ObjectId,
           ref: "Order", 
        },
    ],
});

//middleware of mongoose to delete related data for any object
// customerSchema.pre("findOneAndDelete", async()=>{
//     console.log("Pre Middleware");
// });

customerSchema.post("findOneAndDelete", async(customer)=>{
    if(customer && customer.orders.length){
        let res = await Order.deleteMany({ _id: { $in: customer.orders}});
        console.log(res);
    }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

// const addOrder = async()=>{
//     let res = await Order.insertMany([
//         {item: "Samosa", price: 15},
//         {item: "Chips" , price:10},
//         {item: "Chocolate", price:20},
//     ]);
//     console.log(res);
// };
// addOrder();

// const addCustomer = async()=>{
//     let cus1 = new Customer({
//         name:"Rahul",
//     });
//     let order1 = await Order.findOne({item:"Chips"});
//     let order2 = await Order.findOne({item:"Chocolate"});
//     cus1.orders.push(order1);
//     cus1.orders.push(order2);

//     let res = await cus1.save();
//     console.log(res);

// };

const findCustomer = async()=>{
    let result = await Customer.find({}).populate("orders");
    console.log(result[0]);
};

const addCustomer = async()=>{
    let newCust = new Customer({
        name:"Karan Arjun",
    });

    let newOrder = new Order({
        item : "burger",
        price : 200,
    });

    newCust.orders.push(newOrder);
    await newOrder.save();
    await newCust.save();
    console.log("Added new customer");
};

const deleteCustomer = async()=>{
    let data = await Customer.findByIdAndDelete('699c1f8072063b82537a1a9d');
    console.log(data);
};
deleteCustomer();

//addCustomer();

//findCustomer();

//addCustomer();
//even though we can see the whole object under the customer section in the terminal but only the objectId is store in the DB
