'use strict';

const express = require('express');
const multiparty = require('connect-multiparty');
const Auth = require('../middlewares/authenticate');
const UserBL = require('../businessLayer/bl/UserBL');

const api = express.Router();
const upload = multiparty({uploadDir: './uploads/users'});

api.post('/register', async (req, res) => {
    try {
        const user = await UserBL.register(req.body);
        return res.status(200).json({
            user,
            message: 'The user was registered successfully'
        });
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was a problem at saving the user'});
    }
});

api.post('/login', Auth.verifyAuth, async (req, res) => {
    try {
        const token = await UserBL.login(req.body);
        if(!token) {
            return res.status(404).json({message: 'The email is not registered'});
        }
        return res.status(200).json({
            message: 'The user has logged in correctly',
            token
        });
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was a problem'});
    }
});

api.put('/update-user/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const user = await UserBL.updateUser(req.params.id, req.body);
        if(!user) {
            return res.status(404).json({message: 'The user could not be updated'});
        }
        return res.status(200).json({user});
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was an error while updating the user'});
    }
});

api.post('/upload-user-image', [Auth.verifyAuth, upload], async (req, res) => {
    const image = req.files && req.files.image;

    try {
        const result = await UserBL.uploadImage(req.params.id, image);
        if(!result.user) {
            return res.status(404).json({message: 'The user could not be updated'});
        }
        return res.status(200).json(result);
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was an error while updating the user'});
    }
});

api.get('/get-user-image/:imageFile', Auth.verifyAuth, async (req, res) => {
    try {
        const filePath = await UserBL.getImageFile(req.params.imageFile);
        if(!filePath) {
            return res.status(404).json({message: 'The image was not founded'});
        }
        return res.sendFile(filePath);
    } catch(error) {
        return res.status(500).json({message: 'There was an error while reading the image'});
    }
});

module.exports = api;
