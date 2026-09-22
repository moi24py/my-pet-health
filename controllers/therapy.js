const Therapy = require("../models/therapy");
const Pet = require("../models/pet");
const Vet = require("../models/vet");
const options = {month: 'long'};

// adding 0 to days between 1-9
function dayOfMonth(d) { 
    return (d.getDate() < 10 ? '0' : '') + d.getDate();
}

// adding '0' to months between 1-9 and adding + 1 because months start from 0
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

module.exports.index = async (req, res, next) => {
    const id = req.user._id;
    const therapies = await Therapy.find({author: id})
	res.render('therapy/index', {name: 'List of therapies', therapies})
};

module.exports.newTherapyForm = async (req, res, next) => {
    const user = req.user._id;
    const pets = await Pet.find({author: user})
	// if the user has not created pets profiles yet, redirect to new pet
    if (pets < 1) {
        req.flash('error', "To make therapies, please create a pet profile first.");
        return res.redirect('/pets/new');
    }
    const vets = await Vet.find({author: user})
    res.render('therapy/new_therapy', {name:'New therapy', pets, vets})
};

module.exports.createTherapy = async (req, res, next) => {
    const user = req.user._id;
    const therapy = new Therapy(req.body.therapy);
    therapy.author = user
    await therapy.save()
    res.redirect(`/therapy/${therapy.id}`)
};

module.exports.showTherapy = async (req, res, next) => {
    const user = req.user._id;
    const {id} = req.params;
	const therapy = await Therapy.findById(id)
	const name = (therapy.pet_name)
    const {date_from, date_to} = therapy;
    const monthFrom = new Intl.DateTimeFormat('en-US', options).format(date_from);
    const monthTo = new Intl.DateTimeFormat('en-US', options).format(date_to);
    const hoursFrom = hours(date_from);
    const minutesFrom = minutes(date_from);
    const hoursTo = hours(date_to);
    const minutesTo = minutes(date_to);
	const pet = await Pet.find({ author: user, name: name })
	const petImg = pet[0].img.path;
	res.render('therapy/show', {name: `${therapy.title}`, therapy, petImg, date_from, monthFrom, date_to, monthTo, hoursFrom, hoursTo, minutesFrom, minutesTo})
};

module.exports.editTherapyForm = async (req, res, next) => {
    const user = req.user._id;
    const {id} = req.params;
	const therapy = await Therapy.findById(id)
    if (!therapy) {
        req.flash('error', "Sorry, can't find that therapy");
        return res.redirect('/therapy');
    }
    const name = (therapy.pet_name)
	const pet = await Pet.find({ author: user, name: name })
	const petImg = pet[0].img;
    const petName = pet[0].name;
    const pets = await Pet.find({author: user})
    const vets = await Vet.find({author: user})
    const vetName = therapy.vet_name;
    const {date_from} = therapy;
    const {date_to} = therapy;
    const dayFrom = dayOfMonth(date_from);
    const hoursFrom = hours(date_from);
    const minutesFrom = minutes(date_from);
    const monthFrom = monthOfYear(date_from);
    const dayTo = dayOfMonth(date_to);
    const monthTo = monthOfYear(date_to);
    const hoursTo = hours(date_to);
    const minutesTo = minutes(date_to);
    res.render('therapy/edit_therapy', {name: `Edit therapy`, vets, vetName, therapy, petImg, petName, pets, date_from, date_to, monthFrom, dayFrom, monthTo, dayTo, hoursFrom, minutesFrom, hoursTo, minutesTo})
};

module.exports.updateTherapy = async (req, res) => {
    const {id} = req.params;
    const therapy = await Therapy.findByIdAndUpdate(id, {...req.body.therapy}, {runValidators: true});
    therapy.save();
    req.flash('success', 'Therapy successfully updated');
    res.redirect(`/therapy/${therapy.id}`);
};

module.exports.deleteTherapy = async (req, res) => {
    const {id} = req.params;
    await Therapy.findByIdAndDelete(id);
    req.flash('success', 'Therapy successfully deleted');
    res.redirect('/therapy');
};