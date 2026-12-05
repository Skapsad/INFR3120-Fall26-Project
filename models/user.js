const mongoose = require('mongoose');
const plugin = require('passport-local-mongoose');
const passportLocalMongoose = plugin.default ?? plugin;

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true
  }
});

userSchema.plugin(passportLocalMongoose, {
  usernameField: 'email',
  usernameLowerCase: true
});

module.exports = mongoose.model('User', userSchema);