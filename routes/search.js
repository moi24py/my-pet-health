const express = require('express');
const router = express.Router({mergeParams: true})

// higher order fun that automatically calls 'next()' for async funs
const wrapAsync = require('../utils/wrapAsync');

// import models: pet, note, med, visit, therapy, vet
const Med = require('../models/med');
const Pet = require('../models/pet');
const Note = require('../models/note');
const Vet = require('../models/vet');
const Visit = require('../models/visit');
const Therapy = require('../models/therapy');

router.get('/', wrapAsync(async(req, res) => {

	const user = req.user._id;
	const q = req.query.q;

	// retrieve the user documents from the database matching the query entered by the user
	const pets = [];
	const foundPets = await Pet.find( { author: user, $text: { $search: q } })
	pets.push(...foundPets);

	const notes = [];
	const foundNotes = await Note.find( { author: user, $text: { $search: q } })
	notes.push(...foundNotes);

	const vets = [];
	const foundVets = await Vet.find( { author: user, $text: { $search: q } })
	vets.push(...foundVets);

	const therapies = [];
	const foundTherapies = await Therapy.find( { author: user, $text: { $search: q } })
	therapies.push(...foundTherapies);

	const meds = [];
	const foundMeds = await Med.find( { author: user, $text: { $search: q } })
	meds.push(...foundMeds);

	const visits = [];
	const foundVisits = await Visit.find( { author: user, $text: { $search: q } })
	visits.push(...foundVisits);

	// found documents counter
	const sumOfFounds = pets.length + notes.length + therapies.length + meds.length + visits.length + vets.length;

	// if there are no documents found alert the user
	if (sumOfFounds < 1) {
		return res.render('search', {name: `search ${q}`, q, sumOfFounds})
	}

	// otherwise show the documents
	res.render('search', {name: `search ${q}`, q, sumOfFounds, pets, notes, therapies, meds, visits, vets})
}))

module.exports = router;