const express = require('express');
const router = express.Router({mergeParams: true})

// higher order fun that automatically calls 'next()' for async funs
const wrapAsync = require('../utils/wrapAsync');

// upload pictures to cloudinary
const multer = require('multer');
const {storage} = require('../cloudinary')
const upload = multer({ storage })

// import pets routes controllers
const pets = require("../controllers/pets")

// import middlewares
const {isLoggedIn, isPetAuthor, validatePet} = require('../middleware');

// handles PUT and DELETE methods
const methodOverride = require('method-override');
router.use(methodOverride('_method'));

//--- ROUTES ---//

router.route('/')
    // page to view all pets
    .get(isLoggedIn, wrapAsync(pets.index))
    // new pet post route, redirect to the page of the new pet
    .post(isLoggedIn, upload.single('pet[img]'), validatePet, wrapAsync(pets.createPet))

// page that serves the template for a new pet
router.get('/new', isLoggedIn, wrapAsync(pets.newPetForm))

// detail page of a pet
router.route('/:id')
	.get(isLoggedIn, isPetAuthor, wrapAsync(pets.showPet))
	.put(isLoggedIn, isPetAuthor, upload.single('pet[img]'), validatePet, wrapAsync(pets.updatePet))
	.delete(isLoggedIn, isPetAuthor, wrapAsync(pets.deletePet))

// edit pet profile
router.get('/:id/edit', isLoggedIn, isPetAuthor, wrapAsync(pets.editPetForm))

module.exports = router;