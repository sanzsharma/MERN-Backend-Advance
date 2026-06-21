// // Import the Mongoose library:
// const mongoose = require('mongoose');
// const dotenv = require('dotenv')

// //load env config
// dotenv.config()

// // Create a connectDB
// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGODB_URI);
//     console.log(`MongoDB Connected: {conn.connection.host}`);
//   } catch (error) {
//     console.error(error.message);
//     process.exit(1);
//   }
// }

// // export the connectDB function
// module.exports = connectDB;


const mongoose = require('mongoose');
const dotenv = require('dotenv')

//load env configuration
dotenv.config()

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI,
         {
    //   useNewUrlParser: true,
    });
    console.log(`MongoDB Connected`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

module.exports = connectDB;





