const Med = require("../models/med");
const Vet = require("../models/vet");
const Pet = require("../models/pet");
const add = require('date-fns/add');
const options = {month: 'long'}
const medType = ['supplement', 'medication'];

const units = [
    ['grams', 'milligrams', 'micrograms'],
    ['grains', 'drams', 'ounces'],
    ['sticks', 'pills', 'tablets', 'capsules', 'drops', 'teaspoons', 'tablespoons']
];

module.exports.index = async (req, res, next) => {
    const id = req.user._id;
    const meds = await Med.find({author : id});
    res.render('meds/index', {name: 'Medications', meds})
};

module.exports.newMedForm = async (req, res, next) => {
    const user = req.user._id;
	// if the user has not created pets profiles yet, redirect to new pet
	const pets = await Pet.find({author: user})
    if (pets.length < 1) {
        req.flash('error', "To add supplements & medications, please create a pet profile first.");
        return res.redirect('/pets/new');
    }
    // if the user has not created vets profiles yet, show new med page without select vet
    const vets = await Vet.find({author: user})
    if (vets.length < 1) {
        return res.render('meds/new_med', {name:'New med', pets, units})
    }
    // if user has at least 1 pet and 1 vet
    res.render('meds/new_med', {name:'New med', pets, vets, units})
};

module.exports.createMed = async (req, res, next) => {
    const user = req.user._id;
	const med = new Med(req.body.med);
    med.author = user;
	await med.save()
    req.flash('success', 'Medication successfully created');
	res.redirect(`/meds/${med.id}`)
};

module.exports.viewMed = async (req, res, next) => {
    const user = req.user._id;
	const {id} = req.params;
	const med = await Med.findById(id);
    if (!med) {
        req.flash('error', "Sorry, can't find that med");
        return res.redirect('/meds');
    }
	const petName = (med.pet_name);
	const pet = await Pet.find({ author: user, name: petName });
    const petImg = pet[0].img;
    const totDays = Math.floor(med.box_qty / med.daily_dosage);
    const newDate = add(new Date(med.bought_date), {
        days: totDays,
    })
    const month = (new Intl.DateTimeFormat('en-US', options).format(newDate));
    const da = med.bought_date;
    const date = da.toISOString().substring(0, 10)
	res.render('meds/show', {name: `${med.title}`, med, petImg, newDate, month, petName, date})
};

module.exports.editMedForm = async (req, res, next) => {
    const user = req.user._id;
    const {id} = req.params;
	const foundMed = await Med.findById(id)
    if (!foundMed) {
        req.flash('error', "Sorry, can't find that med");
        return res.redirect('/meds');
    }
	const pets = await Pet.find({author: user})
    const vets = await Vet.find({author: user})
    const vetName = foundMed.vet_name;
	const name = foundMed.pet_name;
    const mtype = foundMed.med_type;
    const ddu = foundMed.daily_dosage_unit;
	const pet = await Pet.find({ author: user, name: name })
    const petName = pet[0].name;
	const petImg = pet[0].img;
    const da = foundMed.bought_date;
    const date = da.toISOString().substring(0, 10)

	res.render('meds/edit_med', {name: 'Edit med', foundMed, petImg, petName, pets, vets, units, date, vetName, medType, mtype, ddu})
};

module.exports.updateMed = async (req, res, next) => {
    const med = await Med.findByIdAndUpdate(req.params.id, {...req.body.med }, {runValidators: true});
    await med.save();
    req.flash('success', 'Medication successfully updated');
	res.redirect(`/meds/${med.id}`)
};

module.exports.deleteMed = async (req, res, next) => {
    const {id} = req.params;
    await Med.findByIdAndDelete(id);
    req.flash('success', 'med successfully deleted');
    res.redirect('/meds');
};