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
    // parse the new vet form
	const vet = new Vet(req.body.vet);
	await vet.save()
	console.log(vet.primary)
	// if this new vet is marked as primary
	if (vet.primary == 'on') {
		// find the one who already is marked as primary and toggle off
		const filter = { author: user, primary: 'on' };
		const update = { primary: '' };
		const foundVet = await Vet.findOneAndUpdate(filter, update, {
  		returnOriginal: false, runValidators: true, new: true });
		  console.log(foundVet)
		  if (foundVet) {
				await foundVet.save()
		// if none of the vets has primary set to on, set the new vet as primary
		  } else {
			  vet.primary = 'on';
		  }
	}
	// save the new vet in the db
	vet.author = user;
	await vet.save()
	.then(data => {
		req.flash('success', 'Vet successfully created');
		console.log('Vet successfully stored in db')
		console.log(data)
		res.redirect(`/vets/${vet.id}`)
	})
	.catch(err => {
		req.flash('error', "Sorry, can't find that vet");
		console.log('Could not store vet in db')
		console.log(err)
		res.redirect('/vets')
	})
};

module.exports.editVetForm = async (req, res) => {
    const {id} = req.params;
	const vet = await Vet.findById(id)
    res.render('vets/edit_vet', {name: 'Edit vet', vet})
};

module.exports.updateVet = async (req, res) => {
	const user = req.user._id;
    const {id} = req.params;
	const filter = { author: user, primary: 'on' };
	const update = { primary: 'on' };
	const vet = await Vet.findByIdAndUpdate(id, {...req.body.vet});
	if (!req.body.vet.primary) {
		vet.primary = '';
		const foundVet = await Vet.findOne(filter).exec()
		if (!foundVet) {
		vet.primary = 'on';
		req.flash('error', "This is the primary vet clinic. Please, set another vet clinic as primary before trying this operation.");
		res.redirect(`/vets/${vet.id}`);
		}
	} else {
		const foundVet = await Vet.findOneAndUpdate(filter, update, {
  		returnOriginal: false, runValidators: true, new: true });
		await foundVet.save()
	}
    await vet.save();
    req.flash('success', 'Vet successfully updated');
    res.redirect('/vets');
};

module.exports.deleteVet = async (req, res) => {
    const {id} = req.params;
    await Vet.findByIdAndDelete(id);
    req.flash('success', 'Vet successfully deleted');
    res.redirect('/vets');
};