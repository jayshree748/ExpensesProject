import mongoose from "mongoose";
export const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI, {dbName: "ExpensesDB"});
    console.log("MongoDB Connected");
};



// await mongoose.connect(process.env.MONGO_URI, {
//   dbName: "ExpensesDB"
// });
