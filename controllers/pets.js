const Note = require("../models/note");
const Pet = require("../models/pet");
const Therapy = require("../models/therapy");
const Visit = require("../models/visit");
const Med = require("../models/med");
const Image = require("../models/imageModel");
const options = {month: 'long'}

module.exports.index = async (req, res) => {
	const id = req.user._id;
	const pets = await Pet.find({author : id})
	res.render('pets/index', {name: 'Your pets', pets})
};

module.exports.newPetForm = async (req, res) => {
    res.render('pets/new_pet', {name:'New pet'})
};

module.exports.createPet = async (req, res) => {
	const user = req.user._id;

	// if a pet with that name already exisits do not save this pet profile
	const {name} = {...req.body.pet};
	const foundPets = await Pet.findOne({author : user, name : name})
	if (foundPets) {
		req.flash('error', `You have already created a pet profile named "${name}". Please choose another name.`);
        return res.redirect('/pets/new');
	}

	// if a pet with that name does not exist, create a new pet profile
    const pet = new Pet(req.body.pet);
	if (pet.img != '') {
		const uploadimage = new Image({
			img: req.body.pet.img
		})
		uploadimage.img = req.file;
		uploadimage.save()
		pet.img = uploadimage.img;
	}
		pet.author = user;
		await pet.save()
		res.redirect(`/pets/${pet.id}`)
};

module.exports.showPet = async (req, res) => {
    const {id} = req.params;
    const pet = await Pet.findById(id)
    const petName = pet.name;
	const user = req.user._id;
    const petNote = await Note.find({ author: user, pet_name: petName })
    const petTherapy = await Therapy.find({ author: user, pet_name: petName })
    const petVisit = await Visit.find({ author: user, pet_name: petName })
	const petMed = await Med.find({ author: user, pet_name: petName })
	const {birthdate} = pet;
  	const birthYear = birthdate.getFullYear();
  	const getDate = new Date;
	const todayYear = getDate.getFullYear();
  	const age = todayYear - birthYear;
	const month = (new Intl.DateTimeFormat('en-US', options).format(birthdate));
	if (pet.vax) {
		const vax = pet.vax;
		const isoDateVax = vax.toISOString().substring(0, 10);
    	return res.render('pets/show', {name: `${pet.name}'s page`, pet, petNote, petTherapy, petVisit, petMed, birthdate, month, age, isoDateVax})
	} else {
	res.render('pets/show', {name: `${pet.name}'s page`, pet, petNote, petTherapy, petVisit, petMed, birthdate, month, age})
	}
};

module.exports.editPetForm = async (req, res) => {
    const {id} = req.params;
	const foundPet = await Pet.findById(id)
    if (!foundPet) {
        req.flash('error', "Sorry, can't find that note");
        return res.redirect('/pets');
    }
	let date = foundPet.birthdate;
	let isoDate = date.toISOString().substring(0, 10)
	if (foundPet.vax) {
		let vax = foundPet.vax;
		let isoDateVax = vax.toISOString().substring(0, 10)
		return res.render('pets/edit_pet', {name: 'Edit pet', foundPet, isoDate, isoDateVax})
	}
	res.render('pets/edit_pet', {name: 'Edit pet', foundPet, isoDate})
}

module.exports.updatePet = async (req, res) => {
	const user = req.user._id;
	const {id} = req.params;

	// check if a pet with that name already exists
	const newName = req.body.pet.name;
	const foundPets = await Pet.findOne({author : user, name : newName})

	// if a pet with that name does not exist, update
	if (!foundPets) {
	const p = await Pet.findById(id);
	const petImg = {...p.img};
    const pet = await Pet.findByIdAndUpdate(id, {...req.body.pet }, {runValidators: true});
	if (pet.img != '') {
	    const uploadimage = new Image({
		img: req.body.pet.img
	})
	uploadimage.img = req.file;
	uploadimage.save()
	pet.img = uploadimage.img;
	}
	pet.img = petImg;
	await pet.save()
    req.flash('success', 'Pet profile successfully updated');
	return res.redirect(`/pets/${pet.id}`)
	}

	// if a pet is found
	if (foundPets) {
		// if it is not the same pet that the user wants to edit: abort operation
		if (id != foundPets.id) {
			req.flash('error', `You have already created a pet profile named "${newName}". Please choose another name.`);
        	return res.redirect(`/pets/${id}/edit`);
		} else {
			const p = await Pet.findById(id);
			const petImg = {...p.img};
    		const pet = await Pet.findByIdAndUpdate(id, {...req.body.pet }, {runValidators: true});
			if (pet.img != '') {
	    		const uploadimage = new Image({
					img: req.body.pet.img
			})
			uploadimage.img = req.file;
			uploadimage.save()
		pet.img = uploadimage.img;
	}
	pet.img = petImg;
	await pet.save()
    req.flash('success', 'Pet profile successfully updated');
	return res.redirect(`/pets/${pet.id}`)

		}
 	}
};

module.exports.deletePet = async (req, res) => {
	const user = req.user._id;
    const {id} = req.params;
	const pet =  await Pet.findById(id);
	const {name} = pet;
	await Note.deleteMany({author: user, pet_name: name});
	await Visit.deleteMany({author: user, pet_name: name});
	await Therapy.deleteMany({author: user, pet_name: name});
	await Med.deleteMany({author: user, pet_name: name});
	await Pet.findByIdAndDelete(id);
    req.flash('success', 'Pet profile successfully deleted');
    res.redirect('/pets');
};