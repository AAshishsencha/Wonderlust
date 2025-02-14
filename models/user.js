
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passwordLocalMongoose = require("passport-local-mongoose");



const userSchema = new Schema({
    email:{
        type: String,
        required: true,
    },

});

userSchema.plugin(passwordLocalMongoose); // it Add username , password , salt 

module.exports = mongoose.model('User' , userSchema);