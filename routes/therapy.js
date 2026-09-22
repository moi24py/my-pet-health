const express = require('express');
const router = express.Router({mergeParams: true})

// higher order fun that automatically calls 'next()' for async funs
const wrapAsync = require('../utils/wrapAsync');

// import therapy routes controllers
const therapy = require("../controllers/therapy")

// import middlewares
const {isLoggedIn, isTherapyAuthor, validateTherapy} = require('../middleware');

// handles PUT PATCH methods
const methodOverride = require('method-override');
router.use(methodOverride('_method'));

//--- ROUTES ---//

router.route('/')
    // page to view all therapies
    .get(isLoggedIn, wrapAsync(therapy.index))
    // new therapy post route, redirect to the page of the new therapy
    .post(isLoggedIn, validateTherapy, wrapAsync(therapy.createTherapy))

// page that serves the template for a new therapy
router.get('/new', isLoggedIn, wrapAsync(therapy.newTherapyForm))

// detail page of a therapy
router.route('/:id')
	.get(isLoggedIn, isTherapyAuthor, wrapAsync(therapy.showTherapy))
	.put(isLoggedIn, isTherapyAuthor, validateTherapy, wrapAsync(therapy.updateTherapy))
	.delete(isLoggedIn, isTherapyAuthor, wrapAsync(therapy.deleteTherapy))

// edit therapy
router.get('/:id/edit', isLoggedIn, isTherapyAuthor, wrapAsync(therapy.editTherapyForm))

module.exports = router;