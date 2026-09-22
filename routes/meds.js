const express = require('express');
const router = express.Router({mergeParams: true})

// higher order fun that automatically calls 'next()' for async funs
const wrapAsync = require('../utils/wrapAsync');

// import controllers
const meds = require("../controllers/meds");

// import middlewares
const {isLoggedIn, isMedAuthor, validateMed} = require('../middleware');

// handles PUT and DELETE methods
const methodOverride = require('method-override');
router.use(methodOverride('_method'));

//--- ROUTES ---//

router.route('/')
	// route to view all medications
	.get(isLoggedIn, wrapAsync(meds.index))
	// post route, save the new med in the database and redirect to its page
	.post(isLoggedIn, validateMed, wrapAsync(meds.createMed))

// page that serves the template for a new med
router.get('/new', isLoggedIn, wrapAsync(meds.newMedForm))

// page to view a specific med
router.route('/:id')
	// detail page of a med
	.get(isLoggedIn, isMedAuthor, wrapAsync(meds.viewMed))
	// update med: updating the document in the database
	.put(isLoggedIn, isMedAuthor, validateMed, wrapAsync(meds.updateMed))
	// delete a med
	.delete(isLoggedIn, isMedAuthor, wrapAsync(meds.deleteMed))

// update med: serving the form with prefilled fields
router.get('/:id/edit', isLoggedIn, isMedAuthor, wrapAsync(meds.editMedForm))

module.exports = router;
