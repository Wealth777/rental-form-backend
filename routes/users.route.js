const express = require('express');
const routes = express.Router();
const { createForm, getform } = require('../controllers/users.controller');

routes.post('/form', createForm);
routes.get('/form', getform);

module.exports = routes;