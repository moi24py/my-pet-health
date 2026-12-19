const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const imageSchema = require('./imageSchema');

const petSchema = new Schema({
    species: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 30
    },
    name: {
        type: String,
        required: true,
        lowercase: true,
        minlength: 2,
        maxlength: 30,
        index: 'text'
    },
    birthdate: {
        type: Date,
        required: true,
        min: '1971-01-01',
    },
    microchip: {
        type: String,
        maxlength: 50
    },
    img: {
        type: imageSchema,
        required: true,
    },
    age: {
        type: Number,
        min: 0,
        max: 50,
        required: true
    },
    allergy: {
        type: String,
        maxlength: 1000,
        index: 'text'
    },
    intollerance: {
        type: String,
        maxlength: 1000,
        index: 'text'
    },
    vax: {
        type: Date,
        min: '1971-01-01'
    },
    author: { 
        type: Schema.Types.ObjectId, 
        ref: 'User'
    },
});

const pet = mongoose.model('Pet', petSchema);

module.exports = pet;
