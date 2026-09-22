const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const visitSchema = new Schema({
  title: {
    type: String,
    minlength:2,
    maxlength: 30,
    required: true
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
    minlength: 2,
    maxlength: 1000
  },
  pet_name: {
    type: String,
    minlength:2,
    maxlength: 30,
    required: true
  },
  vet_name: {
    type: String,
    minlength:2,
    maxlength: 40,
    required: true
  },
  author: { 
    type: Schema.Types.ObjectId, 
    ref: 'User'
  }
});

visitSchema.index({'$**': 'text'});

const visit = mongoose.model('Visit', visitSchema);
module.exports = visit;