const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const therapySchema = new Schema({
  title: {
    type: String,
    min: 2,
    max: 40,
    required: true
  },
  date_from: {
    type: Date,
    default: Date.now,
    required: true,
    min: '2018-01-01',
  },
  date_to: { 
    type: Date,
    default: Date.now,
    required: true,
    min: '2018-01-01',
  },
  description: {
    type: String,
    min: 2,
    max: 2000,
    required: true,
  },
  pet_name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30
  },
  vet_name: {
    type: String,
    minlength: 2,
    maxlength: 40
  },
  author: { 
    type: Schema.Types.ObjectId, 
    ref: 'User'
  }
});

therapySchema.index({'$**': 'text'});

const therapy = mongoose.model('Therapy', therapySchema);
module.exports = therapy;