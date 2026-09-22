const {noteSchema, vetSchema, medSchema, visitSchema, petSchema, therapySchema} = require('./schemas')

const Note = require('./models/note');
const Vet = require('./models/vet');
const Pet = require('./models/pet');
const Therapy = require('./models/therapy');
const Med = require('./models/med');
const Visit = require('./models/visit');

const ExpressError = require('./utils/expressError');


module.exports.validateNote = (req, res, next) => {
    const { error } = noteSchema.validate(req.body);
    console.log(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',')
        throw new ExpressError(msg, 400)
    } else {
        next();
    }
}

module.exports.validateVet = (req, res, next) => {
	const {error} = vetSchema.validate(req.body);
	if (error) {
        const msg = error.details.map(element => element.message).join(',')
		throw new ExpressError(msg, 400)
    } else {
        next();
    }
}

module.exports.validateMed = (req, res, next) => {
	const {error} = medSchema.validate(req.body);
	if (error) {
        const msg = error.details.map(element => element.message).join(',')
		throw new ExpressError(msg, 400)
    } else {
        next();
    }
}

module.exports.validateTherapy = (req, res, next) => {
    const { error } = therapySchema.validate(req.body);
    console.log(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',')
        throw new ExpressError(msg, 400)
    } else {
        next();
    }
}

module.exports.validatePet = (req, res, next) => {
    const { error } = petSchema.validate(req.body);
    console.log(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',')
        throw new ExpressError(msg, 400)
    } else {
        next();
    }
}

module.exports.validateVisit = (req, res, next) => {
    const { error } = visitSchema.validate(req.body);
    console.log(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',')
        throw new ExpressError(msg, 400)
    } else {
        next();
    }
}

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.flash('error', 'You must be signed in first!');
        return res.redirect('/users/login');
    }
    next();
}

module.exports.isNoteAuthor = async (req, res, next) => {
	const {id} = req.params;
	const note = await Note.findById(id);
	if (!note.author.equals(req.user._id)) {
		req.flash('error', 'You do not have permission to do that!');
		return res.redirect('/');
	}
    next();
}


module.exports.isPetAuthor = async (req, res, next) => {
	const {id} = req.params;
	const pet = await Pet.findById(id);
	if (!pet.author.equals(req.user._id)) {
		req.flash('error', 'You do not have permission to do that!');
		return res.redirect('/');
	}
    next();
}

module.exports.isVetAuthor = async (req, res, next) => {
	const {id} = req.params;
	const vet = await Vet.findById(id);
	if (!vet.author.equals(req.user._id)) {
		req.flash('error', 'You do not have permission to do that!');
		return res.redirect('/');
	}
    next();
}

module.exports.isVisitAuthor = async (req, res, next) => {
	const {id} = req.params;
	const visit = await Visit.findById(id);
	if (!visit.author.equals(req.user._id)) {
		req.flash('error', 'You do not have permission to do that!');
		return res.redirect('/');
	}
    next();
}

module.exports.isTherapyAuthor = async (req, res, next) => {
	const {id} = req.params;
	const therapy = await Therapy.findById(id);
	if (!therapy.author.equals(req.user._id)) {
		req.flash('error', 'You do not have permission to do that!');
		return res.redirect('/');
	}
    next();
}

module.exports.isMedAuthor = async (req, res, next) => {
	const {id} = req.params;
	const med = await Med.findById(id);
	if (!med.author.equals(req.user._id)) {
		req.flash('error', 'You do not have permission to do that!');
		return res.redirect('/');
	}
    next();
}