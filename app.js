// ENV to check environment (development or production)
if (process.env.NODE_ENV !== "production") {
	require('dotenv').config();
}

// import Express and creating a new instance
const express = require('express');

// require root path
const path = require('path');

// mongoose model for creating schemas
const mongoose = require('mongoose');

// ejs mate module to extend ejs options and including boilerplate
const ejsMate = require('ejs-mate');

// session module
const session = require('express-session');

// flash module
const flash = require('connect-flash');

// custom class manage errors
const ExpressError = require('./utils/expressError');

// for form PUT and DELETE methods
const methodOverride = require('method-override');

// requiring routes

const userRoute = require('./routes/users');
const searchRoute = require('./routes/search');
const petRoutes = require('./routes/pets');
const noteRoutes = require('./routes/notes');
const visitRoutes = require('./routes/visits');
const therapyRoutes = require('./routes/therapy');
const vetRoutes = require('./routes/vets');
const medRoutes = require('./routes/meds');

// module that handles registration, login, logout
const passport = require('passport');
// first login strategy (username and password)
const LocalStrategy = require('passport-local');
// import user model
const User = require('./models/user');

// MongoDB session
const MongoStore = require('connect-mongo');

// helmet module to secure Express app with various HTTP headers


// sanitizes user-supplied data to prevent MongoDB Operator Injection
const mongoSanitize = require('express-mongo-sanitize');

const secret = process.env.SECRET;
if (!secret) {
  throw new Error('SECRET variable not set');
}

const dbUrl = process.env.DB_URL;

if (!dbUrl) {
  throw new Error('DB_URL variable not set');
}

// mongoose.connect(dbUrl)
//   .then(() => {
//     console.log('Mongo database connected');
//   })
//   .catch((err) => {
//     console.error('MongoDB connection error:', err);
//     process.exit(1);
//   });


// APP //
const app = express();


// layouts engine extending view ejs
app.engine('ejs', ejsMate);
// set view engine with ejs
app.set('view engine', 'ejs');
// set the view directory path to absolute path equal to root's
app.set('views', path.join(__dirname, './views'));

// parsing x-wwww.urlencoded form data
app.use(express.urlencoded({ extended: true }));
// parsing JSON form data
app.use(express.json());
// extends forms action
app.use(methodOverride('_method'));
// serves the public directory
app.use(express.static(path.join(__dirname, 'public')));

// switch $ and . with _ in req.body object
app.use(
	mongoSanitize({
	  replaceWith: '_',
	}),
);


const store = MongoStore.create({
	mongoUrl: dbUrl,
	touchAfter: 24 * 60 * 60,
	crypto: {
		secret,
	}
});
  
store.on("error", function(e) {
	  console.log("Session store error", e)
})
  
  
// SESSION
const sessionConfig = {
	store,
	name: 'session',
	  secret,
	  resave: true,
	  saveUninitialized: true,
	  cookie: {
  		httpOnly: true,
		secure: false,
  		maxAge: 1000 * 60 * 60 * 24 * 7
	}
}


app.use(session(sessionConfig))

// using passport
app.use(passport.initialize());
// tracks the session
app.use(passport.session());


// first register/login strategy: username, password
passport.use(new LocalStrategy(User.authenticate()));
// store user in session
passport.serializeUser(User.serializeUser());
// delete user from session
passport.deserializeUser(User.deserializeUser());

// use flash for messages
app.use(flash());

app.use((req, res, next) => {
  
	if (!['/login', '/'].includes(req.originalUrl)){
	  req.session.returnTo = req.originalUrl;
	}
  
	res.locals.currentUser = req.user;
	res.locals.success = req.flash('success');
	res.locals.error = req.flash('error');
	  next();
})

// ROUTES //

app.use('/users', userRoute)
app.use('/search', searchRoute)
app.use('/pets', petRoutes)
app.use('/notes', noteRoutes)
app.use('/visits', visitRoutes)
app.use('/therapy', therapyRoutes)
app.use('/vets', vetRoutes)
app.use('/meds', medRoutes)

// home page

app.get('/', (req, res) => {
    res.render('home', {name: 'My Pet Health'})
})

// route providing an error message if the req URL is not listed above 
app.all('*', (req, res, next) => {
	next(new ExpressError('Page not found', 404))
})

// catch all errors
app.use((err, req, res, next) => {
	const {statusCode = 500} = err;
	if(!err.message) err.message = 'Oh no, something went wrong...'
	res.status(statusCode).render('error', {name:'Error', err})
})

// server or setting up a local server
const port = process.env.PORT || 3000;

async function startServer() {
  try {
    await mongoose.connect(dbUrl);

    console.log('Mongo database connected');

    app.listen(port, '0.0.0.0', () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error('Unable to connect to MongoDB:', error);
    process.exit(1);
  }
}

startServer();



