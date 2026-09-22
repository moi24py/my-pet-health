// image schema

const mongoose = require('mongoose');
const Schema = mongoose.Schema;
  
const imageSchema = new Schema({
        url: String,
        filename: String,
});

