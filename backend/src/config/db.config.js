const mongoose = require("mongoose")

exports.ConnectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log(`the db is connect with ${mongoose.connection.host}`);
        
    } catch (error) {
        mongoose.disconnect()
        console.log(error);
        console.log("DB connection failed");
        process.exit(1)
    }
}