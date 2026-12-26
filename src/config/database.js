const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://anudeepandy22_db_user:jQf6yxkeyGzgeHe7@namastenode.qa80wup.mongodb.net/devTinder");
}

module.exports = connectDB;