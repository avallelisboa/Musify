'use strict';

const express = require('express');
const multiparty = require('connect-multiparty');
const Auth = require('../middlewares/authenticate');
const AlbumBL = require('../businessLayer/bl/AlbumBL');

const api = express.Router();
const upload = multiparty({uploadDir: './uploads/album'});

api.get('/album/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const album = await AlbumBL.getAlbum(req.params.id);
        return res.status(200).json({album});
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(404).json({message: 'The artist was not founded'});
    }
});

api.get('/albums/:artistid', Auth.verifyAuth, async (req, res) => {
    try {
        const albums = await AlbumBL.getAlbums(req.params.artistid);
        return res.status(200).json(albums);
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(404).json({
            message: 'There was a problem at finding the albums of this artist'
        });
    }
});

api.post('/addalbum', Auth.verifyAuth, async (req, res) => {
    try {
        const album = await AlbumBL.saveAlbum(req.body);
        return res.status(200).json({album});
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was a problem at trying to save the album'});
    }
});

api.put('/update-album/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const album = await AlbumBL.updateAlbum(req.params.id, req.body);
        return res.status(200).json({album});
    } catch(error) {
        return res.status(500).json({message: 'There was a problem at updating the album'});
    }
});

api.delete('/delete-album/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const album = await AlbumBL.deleteAlbum(req.params.id);
        return res.status(200).json({
            album,
            message: 'The album was deleted successfully'
        });
    } catch(error) {
        return res.status(500).json({message: 'There was a problem at deleting the album'});
    }
});

api.post('/upload-album-image/:id', [Auth.verifyAuth, upload], async (req, res) => {
    const image = req.files && req.files.image;

    try {
        const album = await AlbumBL.uploadImage(req.params.id, image);
        if(!album) {
            return res.status(404).json({message: 'The album could not be updated'});
        }
        return res.status(200).json({album});
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was an error while updating the album'});
    }
});

api.get('/get-album-image/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const filePath = await AlbumBL.getImageFile(req.params.imageFile);
        if(!filePath) {
            return res.status(404).json({message: 'The image was not founded'});
        }
        return res.sendFile(filePath);
    } catch(error) {
        return res.status(500).json({message: 'There was an error while reading the image'});
    }
});

module.exports = api;
