const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const medSchema = new Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30
  },
  med_type: {
    type: String,
    required: true,
    enum: ['supplement', 'medication']
  },
  company: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30
  },
  pet_name: {
    type: String,
    required: true
  },
  bought_date: {
    type: Date,
    required: true,
    min: '2018-01-01'
  },
  buy_before_date: {
    type: Date,
    min: '2018-01-01'
  },
  description: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 1000
  },
  box_qty: {
    type: Number,
    min: 0.1,
    max: 99999
  },
  box_qty_unit: {
    type: String,
    enum: ['grams','milligrams', 'micrograms','grains', 'drams', 'ounces', 'sticks', 'pills', 'tablets', 'capsules', 'drops', 'teaspoons', 'tablespoons']
  },
  daily_dosage: {
    type: Number,
    min: 0.001,
    max: 99999
  },
  daily_dosage_unit: {
    type: String,
    enum: ['grams','milligrams', 'micrograms','grains', 'drams', 'ounces', 'sticks', 'pills', 'tablets', 'capsules', 'drops', 'teaspoons', 'tablespoons']
  },
  unit: {
    type: String,
    enum: ['grams','milligrams', 'micrograms','grains', 'drams', 'ounces', 'sticks', 'pills', 'tablets', 'capsules', 'drops', 'teaspoons', 'tablespoons']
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

medSchema.index({'$**': 'text'});

const med = mongoose.model('Med', medSchema);
module.exports = med;