require('dotenv').config(); // allows access to the .env file to retrieve credentials.
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const session = require('express-session')
const cors = require ('cors');


const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const authRouter = require('./routes/auth');
const groceryRouter = require('./routes/grocery');
const groceryApiRouter = require('./routes/groceryApi');



let app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(cors({
  origin: 'https://grosherey-frontend.onrender.com',
  credentials: true,
})) // allows for cross-origin
app.set('trust proxy', 1) // fixes issues with render and cookies allowing cookies to save between pages.
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


app.use(session({
  secret:process.env.SESSION_SECRET, // session signing key, changing will invalidate all sessions (logout)
  resave:false,
  saveUninitialized:false,
  cookie: {
    sameSite: 'none', // allows cross-site cookies.
    httpOnly: true, // forces https
    secure: true, // allows cookis to run on https 
  }
}));

app.use((req,res,next) =>{ // Debug information regarding sessions.
  console.log(req.path,'session:',req.session,'cookie: ',req.headers.cookie)
  next();
})
app.use('/api/lists', groceryApiRouter);
//app.use('/', indexRouter); // LEGACY, angular handles this.
//app.use('/users', usersRouter); // LEGACY angular handles this
app.use('/', authRouter);
//app.use('/', groceryRouter); // LEGACY, angular handles this


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;