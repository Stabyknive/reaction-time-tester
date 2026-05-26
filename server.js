const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
const PORT = 62126;
const crypto = require("crypto");

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(cookieParser());

app.use((req, res, next) => {
  if (!req.cookies.userId) {
    res.cookie("userId", crypto.randomUUID());
  }
  next();
});

app.use('/', require('./routes/index'));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
