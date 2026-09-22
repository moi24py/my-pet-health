const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const vetSchema = new Schema({
  name: {
    type: String,
    required: [true, 'The name of the vet clinic is required'],
    trim: true,
    minLength: 2,
    maxLength: 40
    },

  phoneOne: {
    type: String,
    required: [true, 'The phone of the vet clinic is required'],
    trim: true,
    minLength: 6,
    maxLength: 20
    },
  
  phoneTwo: {
    type: String,
    trim: true
  },
    
  email: {
    type: String,
    trim: true,
    lowercase: true,
    maxLength: 40,
  },

  primary: String,

  street: {
      type: String,
      lowercase: true,
      required: [true, 'The street of the vet clinic is required'],
      trim: true,
      minLength: 2,
      maxLength: 40
    },
    city: {
      type: String,
      lowercase: true,
      required: [true, 'The city of the vet clinic is required'],
      minLength: 2,
      maxLength: 40
    },
    state: {
      type: String,
      uppercase: true,
      required: [true, 'The state of the vet clinic is required'],
      trim: true,
      minLength: 2,
      maxLength: 40
    },
    zip: {
      type: Number,
      required: [true, 'The zip code of the vet clinic is required'],
      min: 1,
      max: 9999999
      },
    number: {
      type: Number,
      required: [true, 'The address number of the vet clinic is required'],
      min: 1,
      max: 999999
    },
    author: { 
      type: Schema.Types.ObjectId, 
      ref: 'User'
  }
});

vetSchema.index({'$**': 'text'});

const vet = mongoose.model('Vet', vetSchema);
module.exports = vet;