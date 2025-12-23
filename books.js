const mongoose = require('mongoose'); 

main().then((res) => {
    console.log("Connection Succuessful.....!!!");
})
.catch(err => console.log(err)); 

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon'); 
} 


const bookSchema = new mongoose.Schema({            // using schema class and passing our schema 
    title: {
        type: String,
        required: true,
        maxLength: 20,
        minLength: 5,
    },
    author: { 
        type: String,
    },
    price: { 
        type: Number,
        min: [1, "Can't apply negative prices...!"]
    },
    category: {
        type: String,
        enum: ["Fiction", "Non-Fiction"],
    },
    genre:[String],
});

const Book = mongoose.model("Book", bookSchema); // formed collection
// note switch to database in mongoshell

// lets add data 

// let book2 = new Book({
//     title: "English XII",
//     author: "SK Angel",
//     price: 1200,
//     category: "Fiction",
//     genre: ["Marvel", "UBO"],
// });

// book2.save().then((res) => {
//     console.log(res);
// }).catch((err) =>{
//     console.log(err);
// })


Book.findByIdAndUpdate("693ff04e566afd8605fbfb9d", {price: -5000}, {new: true, runValidators: true}).then((res)=> {
    console.log(res);
}).catch((err) =>{ 
    console.log(err.errors.price.properties.message);
});