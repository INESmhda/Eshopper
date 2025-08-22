const express = require('express');

const router = express.Router();

const { register, login, logout,forgotPassword,resetPassword,getUser,updateUserProfile} = require('../Controllers/UserController'); // registre entre {} : registre (objet) appelé 
const auth = require('../Middleware/auth');
const upload = require('../Middleware/upload');
router.post('/add', register);
router.get('/getUser/:id',auth,getUser) ; 
router.post('/login', login);
router.post('/logout', logout);
router.post('/forgotPassword', forgotPassword);
router.post('/resetPassword/:token', resetPassword);
router.put('/updateUserProfile',auth,upload.single("image"),updateUserProfile)
module.exports = router 
