const Note = require("../models/note");
const Pet = require("../models/pet");
const { cloudinary } = require("../cloudinary");
const options = {month: 'long'}

// adding '0' to days between 1-9
function dayOfMonth(d) { 
    return (d.getDate() < 10 ? '0' : '') + d.getDate();
}

// adding '0' to months between 1-9 and adding + 1 because months start from 0
  function monthOfYear(d) { 
    return (d.getMonth() < 10 ? '0' : '') + (d.getMonth() + 1);
}

// adding '0' to hours between 1-9
function hours(d) { 
    return (d.getHours() < 10 ? '0' : '') + d.getHours();
}

// adding '0' to minutes between 1-9
  function minutes(d) { 
    return (d.getMinutes() < 10 ? '0' : '') + d.getMinutes();
}

module.exports.index = async (req, res, next) => {
    const id = req.user._id;
	const notes = await Note.find({author : id});
	res.render('notes/index', {name: 'Your notes', notes})
};

module.exports.createNote = async (req, res, next) => {
	const note = new Note(req.body.note);
	const imgs = req.files.map(file => ({url: file.path, filename: file.filename}));
	note.img.push(...imgs);
    note.author = req.user._id;
	await note.save()
    if (!note) {
        req.flash('error', "Sorry, something went wrong saving that note");
        return res.redirect('/notes');
    }
    req.flash('success', 'Note successfully created');
	res.redirect(`/notes/${note.id}`)
};

module.exports.newNoteForm = async (req, res, next) => {
    const user = req.user._id;
	// if the user has not created pets profiles yet, redirect to new pet
	const foundPets = await Pet.find({author: user})
    if (foundPets < 1) {
        req.flash('error', "To make notes, please create a pet profile first.");
        return res.redirect('/pets/new');
    }
    const pets = await Pet.find({author: user})
    const now = new Date();
    const day = dayOfMonth(now)
    const month = monthOfYear(now);
    const hour = hours(now);
    const minute = minutes(now);
    res.render('notes/new_note', {name:'New note', pets, day, now, month, minute, hour})
};

module.exports.viewNote = async (req, res, next) => {
    const user = req.user._id;
	const {id} = req.params;
	const note = await Note.findById(id);
    if (!note) {
        req.flash('error', "Sorry, can't find that note");
        return res.redirect('/notes');
    }
    const {date} = note;
    const month = (new Intl.DateTimeFormat('en-US', options).format(date));
	const name = (note.pet_name);
    const minute = minutes(date);
    const hour = hours(date);
	const pet = await Pet.find({ author: user, name: name });
	const petImg = pet[0].img;
	res.render('notes/show', {name: `${note.title}`, note, petImg, date, month, hour, minute})
};

module.exports.editNoteForm = async (req, res, next) => {
    const {id} = req.params;
	const foundNote = await Note.findById(id)
    if (!foundNote) {
        req.flash('error', "Sorry, can't find that note");
        return res.redirect('/notes');
    }
    const {date} = foundNote;
    const day = dayOfMonth(date)
    const month = monthOfYear(date);
    const hour = hours(date);
    const minute = minutes(date);
	const picTot = foundNote.img.length;
    const name = foundNote.pet_name;
	const user = req.user._id;
    const pets = await Pet.find({author : user});
	const pet = await Pet.find({author : user, name : name});
    const petName = pet[0].name;
	const petImg = pet[0].img;
	res.render('notes/edit_note', {name: 'Edit note', foundNote, petImg, petName, pets, picTot, date, day, month, hour, minute})
};
  

module.exports.updateNote = async (req, res, err) => {
    const note = await Note.findByIdAndUpdate(req.params.id, {...req.body.note }, {runValidators: true});
    const imgs = req.files.map(file => ({url: file.path, filename: file.filename}));
    if (req.body.deleteImages){
        if ((note.img.length - req.body.deleteImages.length + imgs.length) > 3) {
            req.flash('error', "Sorry, notes can have at most 3 pictures attached");
            return res.redirect('/notes')
        } else {
            for (let filename of req.body.deleteImages) {
                await cloudinary.uploader.destroy(filename);
            }
            await note.updateOne({ $pull: { img: { filename: { $in: req.body.deleteImages } } } })
            note.img.push(...imgs);
            await note.save();
            req.flash('success', 'Note successfully updated');
	        return res.redirect(`/notes/${note.id}`)
        }
    } else {
        if ((3 - note.img.length) < imgs.length) {
            req.flash('error', "Sorry, notes can have at most 3 pictures attached");
            return res.redirect('/notes')
        } else {
            note.img.push(...imgs);
            await note.save();
            req.flash('success', 'Note successfully updated');
            return res.redirect(`/notes/${note.id}`)
        }
    }
};

module.exports.deleteNote = async (req, res, next) => {
    const {id} = req.params;
    await Note.findByIdAndDelete(id);
    req.flash('success', 'Note successfully deleted');
    res.redirect('/notes');
};