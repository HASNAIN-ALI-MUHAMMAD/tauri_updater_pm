import httpErrors from "http-errors";
import express from "express";
import cookieParser from "cookie-parser";
import logger from "morgan";
import indexRouter from './routes/update.js';

const createError = httpErrors;
const app = express();

// view engine setup

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// routes
app.use('/update', indexRouter);


app.get('*', (req, res) => {
  res.send({ message: 'Not found', code: 403 });
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});


export default app;