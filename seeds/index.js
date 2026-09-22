const mongoose = require('mongoose');
const Note = require('../models/note');
const Pet = require('../models/pet');
const noteseeds = require('./notes_seeds');
const petseeds = require('./pets_seeds');

// mongoose.connect('mongodb://localhost:27017/finalpro', { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
	console.log('Mongo database connected')
});

const seedDB = async () => {
	await Note.deleteMany({});
	await Pet.deleteMany({});
	await Note.insertMany(noteseeds);
	await Pet.insertMany(petseeds);
}

seedDB()
.then(() => {
	mongoose.connection.close();
})