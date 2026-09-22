// import model: vet
const Vet = require('../models/vet');

module.exports.index = async (req, res) => {
	const id = req.user._id;
    const vets = await Vet.find({author : id})
	res.render('vets/index', {name: 'Vets contacts', vets})
};

module.exports.showVet = async (req, res) => {
    const {id} = req.params;
	const vet = await Vet.findById(id)
	res.render('vets/show', {name: `${vet.name}`, vet})
};

module.exports.newVetForm = async (req, res) => {
    res.render('vets/new_vet', {name:'New vet'})
};

module.exports.createVet = async (req, res) => {
	const user = req.user._id;
	// if none of the vets in the database is set as primary, the new vet is primary
	const foundVet = await Vet.findOne({author: user, primary: 'on'})
	if (!foundVet) {
    	// parse the new vet form
		const vet = new Vet(req.body.vet);
		await vet.save()
		vet.primary = 'on'
		vet.author = user;
		await vet.save()
		.then(data => {
			req.flash('success', 'Vet successfully created');
			res.redirect(`/vets/${vet.id}`)
		})
		.catch(err => {
			req.flash('error', "Sorry, can't find that vet");
			res.redirect('/vets')
		})
	// if a vet in the database is set as primary, disable primary and set the new vet as primary
	} else {
		if (req.body.vet.primary) {
		foundVet.primary = ''
		await foundVet.save()
    	// parse the new vet form
		const vet = new Vet(req.body.vet);
		await vet.save()
		vet.author = user
		await vet.save()
		.then(data => {
			req.flash('success', 'Vet successfully created');
			res.redirect(`/vets/${vet.id}`)
		})
		.catch(err => {
			req.flash('error', "Sorry, can't find that vet");
			res.redirect('/vets')
		})
		}
		const vet = new Vet(req.body.vet);
		await vet.save()
		vet.author = user
		await vet.save()
		.then(data => {
			req.flash('success', 'Vet successfully created');
			res.redirect(`/vets/${vet.id}`)
		})
		.catch(err => {
			req.flash('error', "Sorry, can't find that vet");
			res.redirect('/vets')
		})
	}
};

module.exports.editVetForm = async (req, res) => {
    const {id} = req.params;
	const vet = await Vet.findById(id)
    res.render('vets/edit_vet', {name: 'Edit vet', vet})
};

module.exports.updateVet = async (req, res) => {
	const user = req.user._id;
	// check if requested vet exists in the database
	const {id} = req.params;
	const newPrimValue = req.body.vet.primary;
	const foundVet = await Vet.findById(id)
	if (!foundVet) {
		req.flash('error', "Sorry, can't find that vet");
		return res.redirect('/vets')
	}
	// if vet exists
	const oldPrimValue = foundVet.primary;
	// if it's primary and the update includes toggle off primary, redirect to make a new vet
	if (oldPrimValue && !newPrimValue) {
		req.flash('error', "Sorry, can't toggle off 'primary' from the primary vet. Please set other vet as primary first.");
		return res.redirect('/vets/new')
	}
	// if it's not primary and the update includes toggle on primary, 
	if (!oldPrimValue && newPrimValue) {
		// search the primary vet and toggle off primary
		const primVet = await Vet.findOne({author: user, primary: 'on'})
		primVet.primary = ''
		await primVet.save();
	}
	
	// if vet exists and primary is on, update it
	await Vet.findByIdAndUpdate(id, {...req.body.vet}, {runValidators: true})
	.then(data => {
		req.flash('success', 'Vet successfully updated');
		res.redirect(`/vets/${foundVet.id}`)
	})
	.catch(err => {
		req.flash('error', "Sorry, can't update vet");
		res.redirect('/vets')
	})
};

module.exports.deleteVet = async (req, res) => {
    const {id} = req.params;
	const foundVet = await Vet.findById(id)
	if (!foundVet.primary) {
    	await Vet.findByIdAndDelete(id);
    	req.flash('success', 'Vet successfully deleted');
    	res.redirect('/vets');
	} else {
		req.flash('error', "Sorry, can't delete the primary vet. Please set another vet as primary first, then come back and delete this one.");
		res.redirect('/vets')
	}
};