const express = require('express');
const { registerAdmin, loginAdmin, logoutAdmin, getAdmin } = require('../controllers/admin.controller');
const routes = express.Router()

routes.post('/reg', registerAdmin);
routes.post('/login', loginAdmin);
routes.post('/logout', logoutAdmin);

module.exports = routes;