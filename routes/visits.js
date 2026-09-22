const express = require('express');
const router = express.Router({mergeParams: true})


// higher order fun that automatically calls 'next()' for async funs
const wrapAsync = require('../utils/wrapAsync');

// visits controllers
const visits = require('../controllers/visits')

// import middlewares
const {isLoggedIn, isVisitAuthor, validateVisit} = require('../middleware');

// handles PUT and DELETE methods
const methodOverride = require('method-override');
router.use(methodOverride('_method'));

// --- ROUTES --- //

router.route('/')
	// page to view all your visits
	.get(isLoggedIn, wrapAsync(visits.index))
	// new visit post route, redirect to the page of the new visit
	.post(isLoggedIn, validateVisit, wrapAsync(visits.createVisit))
	

// page that serves the template for a new visit
router.get('/new', isLoggedIn, wrapAsync(visits.newVisitForm))

router.route('/:id')
	// page to view a specific visit
	.get(isLoggedIn, isVisitAuthor, wrapAsync(visits.showVisit))
	// route that updates the visit in the database
	.put(isLoggedIn, isVisitAuthor, validateVisit, wrapAsync(visits.updateVisit))
	// route that deletes a visit from the database
	.delete(isLoggedIn, isVisitAuthor, wrapAsync(visits.deleteVisit))

// page that serves the template for editing a visit
router.get('/:id/edit', isLoggedIn, isVisitAuthor, wrapAsync(visits.editVisitForm))

module.exports = router;