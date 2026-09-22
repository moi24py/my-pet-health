// image model

const mongoose = require('mongoose');
const Schema = mongoose.Schema;
  
const imageSchema = new Schema({
        url: String,
        filename: String,
});

const image = mongoose.model('Image', imageSchema);
module.exports = image;