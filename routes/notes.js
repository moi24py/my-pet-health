const express = require('express');
const router = express.Router({mergeParams: true})

// higher order fun that automatically calls 'next()' for async funs
const wrapAsync = require('../utils/wrapAsync');

// parse multipart/form-data and upload pictures to cloudinary
const multer = require('multer');
const {storage} = require('../cloudinary');
const upload = multer({ storage });

// import controllers
const notes = require("../controllers/notes");

// import validations
const {validateNote, isLoggedIn, isNoteAuthor} = require('../middleware');

// handles PUT and DELETE methods
const methodOverride = require('method-override');
router.use(methodOverride('_method'));

//--- ROUTES ---//

router.route('/')
	// route to view all notes
	.get(isLoggedIn, wrapAsync(notes.index))
	// new note post route, redirect to the page of the new note
	.post(isLoggedIn, upload.array('note[img]', 3), validateNote, wrapAsync(notes.createNote))

// page that serves the template for a new note
router.get('/new', isLoggedIn, wrapAsync(notes.newNoteForm))

// page to view a specific note
router.route('/:id')
	// detail page of a note
	.get(isLoggedIn, isNoteAuthor, wrapAsync(notes.viewNote))
	// update note: updating the document in the database
	.put(isLoggedIn, isNoteAuthor, upload.array('note[img]', 3), validateNote, wrapAsync(notes.updateNote))
	// delete a note
	.delete(isLoggedIn, isNoteAuthor, wrapAsync(notes.deleteNote))

// update note: serving the form with prefilled fields
router.get('/:id/edit', isLoggedIn, isNoteAuthor, wrapAsync(notes.editNoteForm))

module.exports = router;

