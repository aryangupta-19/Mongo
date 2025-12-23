const mongoose = require('mongoose'); 

// mongoose.connect('mongodb://127.0.0.1:27017/test'); // deal in asynchronous way 

main().then((res) => {
    console.log("Connection Succuessful.....!!!");
})
.catch(err => console.log(err)); // executing main function written below and handling error if error occur 

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test'); 
} 

// define schema or blueprint for a collection in test database 

const userSchema = new mongoose.Schema({            // using schema class and passing our schema 
    name: String,
    email: String,
    age: Number
});


const User = mongoose.model("User", userSchema);            // we given it name User but it stored as users in database 
// note whenever using commands in shell there we would use db.users.find but here User....

const Employee = mongoose.model("Employee", userSchema);

// const user2 = new User({
//     name: "Abhay",
//     email: "abhay@gmail.com",
//     age: 21
// });

// user2.
//     save().
//     then((res) =>{
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// User.insertMany([
//     {name: "Avni", email: "avni@gmail.com", age: 12},
//     {name: "Arushi", email: "arushi@gmail.com", age: 15},
//     {name: "Alisha", email: "alisha@gmail.com", age: 25}
// ]).then((res) =>{
//     console.log(res);
// });

// User.find({age: {$gt: 20}}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });

// User.updateOne({name: "Alisha"}, {name: "Raghav"}).then((res) =>{
//     console.log(res);
// }).catch((err) =>{
//     console.log(err);
// });



// User.findOneAndUpdate({name: "Avni"}, {name: "Manisha"}, {new: true}).then((res) =>{
//     console.log(res);
// }).catch((err) =>{
//     console.log(err);
// });


User.findOneAndDelete({name: "Arushi"}, {new: false}).then((res) =>{ 
    console.log(res);
}).catch((err) => {
    console.log(err);
});