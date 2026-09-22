const express = require('express');
const router = express.Router({mergeParams: true})

// higher order fun that automatically calls 'next()' for async funs
const wrapAsync = require('../utils/wrapAsync');

// import pets routes controllers
const vets = require("../controllers/vets")

// import middlewares
const {isLoggedIn, isVetAuthor, validateVet} = require('../middleware');

// handles PUT PATCH methods
const methodOverride = require('method-override');
router.use(methodOverride('_method'));

//--- ROUTES ---//

// page to view all vets
router.route('/')
	.get(isLoggedIn, wrapAsync(vets.index))
	.post(isLoggedIn, validateVet, wrapAsync(vets.createVet))

// page that serves the template for a new vet
router.get('/new', isLoggedIn, wrapAsync(vets.newVetForm))

router.route('/:id')
	// page to view a specific vet
	.get(isLoggedIn, isVetAuthor, wrapAsync(vets.showVet))
	// route that updated vet info in the database
	.put(isLoggedIn, isVetAuthor, validateVet, wrapAsync(vets.updateVet))
	// route that deletes a vet profile from the database
	.delete(isLoggedIn, isVetAuthor, wrapAsync(vets.deleteVet))

// page to edit vet info
router.get('/:id/edit', isLoggedIn, isVetAuthor, wrapAsync(vets.editVetForm))

module.exports = router;