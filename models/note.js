const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const imageSchema = require('./imageSchema');

const noteSchema = new Schema({
  author: { 
    type: Schema.Types.ObjectId, 
    ref: 'User' 
  },
  title: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 40,
    index: 'text'
  },
  date: { 
    type: Date, 
    default: Date.now,
    required: true,
    min: '2018-01-01',
  },
  description: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 2000,
    index: 'text'
  },
  img: {
    type:[imageSchema],
  },
  pet_name: {
    type: String,
    required: true
  }
});

noteSchema.index({'$**': 'text'});

const note = mongoose.model('Note', noteSchema);
module.exports = note;
