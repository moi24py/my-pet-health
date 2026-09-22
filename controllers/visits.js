// import models: visit, pet, vet
const Visit = require('../models/visit');
const Pet = require('../models/pet');
const Vet = require('../models/vet');

// adding 0 to days between 1-9
function dayOfMonth(d) { 
    return (d.getDate() < 10 ? '0' : '') + d.getDate();
}

// adding 0 to months between 1-9
  function monthOfYear(d) { 
    return (d.getMonth() < 10 ? '0' : '') + (d.getMonth() + 1);
}

// adding 0 to hours between 1-9
function hours(d) { 
    return (d.getHours() < 10 ? '0' : '') + d.getHours();
}

// adding 0 to minutes between 1-9
  function minutes(d) { 
    return (d.getMinutes() < 10 ? '0' : '') + d.getMinutes();
}

// option for displating the month in letters
const options = {month: 'long'}

module.exports.index = async (req, res, next) => {
    const id = req.user._id;
    const visits = await Visit.find({author : id})
	res.render('visits/index', {name: 'Your visits', visits})
};

module.exports.showVisit = async (req, res, next) => {
    const {id} = req.params;
	const visit = await Visit.findById(id)
    const date = (visit.date)
    const month = (new Intl.DateTimeFormat('en-US', options).format(date));
    const hour = hours(date);
    const minute = minutes(date);
	const name = (visit.pet_name)
    const user = req.user._id;
	const pet = await Pet.find({ author: user, name: name })
	const petImg = pet[0].img;
	res.render('visits/show', {name: `${visit.title}`, visit, petImg, date, month, hour, minute})
};

module.exports.newVisitForm = async (req, res, next) => {
    const user = req.user._id;
    const pets = await Pet.find({author: user})
	// if the user has not created pets profiles yet, redirect to new pet
    if (pets < 1) {
        req.flash('error', "To add visits, please create a pet profile first.");
        return res.redirect('/pets/new');
    }
	const vets = await Vet.find({ author: user})
    // if the user has not created pets profiles yet, redirect to new pet
    if (vets < 1) {
        req.flash('error', "To add visits, please create a vet profile first.");
        return res.redirect('/vets/new');
    }
    res.render('visits/new_visit', {name:'New visit', pets, vets})
};

module.exports.createVisit = async (req, res, next) => {
    const visit = new Visit(req.body.visit);
    visit.author = req.user._id;
    await visit.save()
    res.redirect(`/visits/${visit.id}`)
};

module.exports.editVisitForm = async (req, res, next) => {
    const {id} = req.params;
	const visit = await Visit.findById(id)
    const {date} = visit;
    const user = req.user._id;
    const pets = await Pet.find({author: user})
    const name = visit.pet_name;
    const vetName = visit.vet_name;
    const pet = await Pet.find({ author: user, name: name })
	const petImg = pet[0].img;
    const petName = pet[0].name;
    const vets = await Vet.find({author: user})
    const day = dayOfMonth(date)
    const month = monthOfYear(date);
    const hour = hours(date);
    const minute = minutes(date);
    res.render('visits/edit_visit', {name: 'Edit visit', visit, vets, pets, petImg, petName, vetName, date, day, month, hour, minute})
};

module.exports.updateVisit = async (req, res, next) => {
    const {id} = req.params;
    const visit = await Visit.findByIdAndUpdate(id, {...req.body.visit}, {runValidators: true});
    visit.save();
    req.flash('success', 'Visit successfully updated');
    res.redirect('/visits');
};

module.exports.deleteVisit = async (req, res, next) => {
    const {id} = req.params;
    await Visit.findByIdAndDelete(id);
    req.flash('success', 'Visit successfully deleted');
    res.redirect('/visits');
};