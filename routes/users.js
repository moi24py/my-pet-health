const express = require('express');
const router = express.Router({mergeParams: true})
const {isLoggedIn} = require('../middleware')
const users = require('../controllers/users');
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');

router.route('/register')
    .get(users.renderRegister)
    .post(wrapAsync(users.createUser))

router.route('/login')
    .get(users.renderLogin)
    .post(passport.authenticate('local', { successRedirect: '/',
    failureRedirect: '/users/login',
    failureFlash: 'Invalid username or password', successFlash:'Welcome back'}), users.login)

router.get('/edit', isLoggedIn, wrapAsync(users.renderEdit))

router.route('/:id')
    .put(isLoggedIn, wrapAsync(users.editUser))
    .delete(isLoggedIn, wrapAsync(users.deleteUser))

router.get('/logout', isLoggedIn, users.logOut);

module.exports = router;