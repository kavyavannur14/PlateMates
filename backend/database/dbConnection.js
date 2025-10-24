import mongoose from 'mongoose';

export const dbConnection = () =>{
       mongoose
       .connect(process.env.MONGO_URI,{
                dbName: "PlateMate",
       })
       .then(() =>{
              console.log("Connected Successfully")
       })
       .catch((err) =>{
              console.log(`Some error occured while connecting to Database : ${err}`);
       });
};