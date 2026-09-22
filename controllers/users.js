const User = require('../models/user');

module.exports.renderRegister = (req, res)=> {
    res.render('users/register', {name: 'Register'})
};

module.exports.createUser = async (req, res, next) => {
    try {
        const {username, password, email} = req.body;
        const newUser = await new User({username, email});
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser)
        req.login(registeredUser, err => {
            if (err) return next(err);
            req.flash('success', `Welcome, ${username}!`);
            res.redirect('/');
            })
    } catch(error) {
        req.flash('error', error.message);
        res.redirect('/users/register');
    }
};


module.exports.renderLogin = (req, res) => {
	res.render('users/login', {name: 'Login'});
};

module.exports.login = (req, res) => {
	const username = req.user;
    req.flash('success', `Welcome back, ${username}!`);
	res.redirect('/');
};

module.exports.renderEdit = async(req, res) => {
    const user = req.user._id;
    const foundUser = await User.findById(user); 
    res.render('users/edit', {name: 'Edit', foundUser});
}

module.exports.editUser = async(req, res) => {
	const user = req.user._id;
    const foundUser = await User.findById(user);
    if (!foundUser) {
        req.flash('error', `Can't find this account`);
	    return res.redirect('/');
    }
    if (req.body.email == '') {
        req.flash('error', `Please insert a valid email address`);
        return res.render('users/edit', {name: 'Edit', foundUser});
    }
    foundUser.email = req.body.email;
    foundUser.save()
    req.flash('success', `Your email has been successfully updated`);
	res.redirect('/');
};

module.exports.deleteUser = async(req, res) => {
    const user = req.user._id;
    await Note.deleteMany({author: user});
	await Visit.deleteMany({author: user});
	await Therapy.deleteMany({author: user});
	await Med.deleteMany({author: user});
    await User.findByIdAndDelete(user);
    req.flash('success', `You have successfully deleted your account`);
	res.redirect('/');
}

module.exports.logOut = (req, res) => {
	req.logout();
	req.flash('success', 'Goodbye!');
	res.redirect('/');
};