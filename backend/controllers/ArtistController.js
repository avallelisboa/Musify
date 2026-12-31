'use strict';

const express = require('express');
const multiparty = require('connect-multiparty');
const Auth = require('../middlewares/authenticate');
const ArtistBL = require('../businessLayer/bl/ArtistBL');

const api = express.Router();
const upload = multiparty({uploadDir: './uploads/artist'});

api.get('/artist/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const artist = await ArtistBL.getArtist(req.params.id);
        return res.status(200).json({artist});
    } catch(error) {
        return res.status(404).json({message: 'The artist was not founded'});
    }
});

api.get('/artists/:page', Auth.verifyAuth, async (req, res) => {
    try {
        const result = await ArtistBL.getArtists(req.params.page);
        return res.status(200).json({
            artists: result.artists,
            pages: result.total
        });
    } catch(error) {
        return res.status(500).json({message: 'There was a problem with the pagination'});
    }
});

api.post('/new-artist', Auth.verifyAuth, async (req, res) => {
    try {
        const artist = await ArtistBL.saveArtist(req.body);
        return res.status(200).json({artist});
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was a problem at saving the artist'});
    }
});

api.put('/update-artist/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const artist = await ArtistBL.updateArtist(req.params.id, req.body);
        return res.status(500).json({artist});
    } catch(error) {
        return res.status(500).json({message: 'There was an error while updating the artist'});
    }
});

api.delete('/delete-artist/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const artist = await ArtistBL.deleteArtist(req.params.id);
        return res.status(200).json({
            artist,
            message: 'The artist was deleted successfully'
        });
    } catch(error) {
        return res.status(500).json({message: 'There was an error at trying to delete the artist'});
    }
});

api.post('/upload-artist-image/:id', [Auth.verifyAuth, upload], async (req, res) => {
    const image = req.files && req.files.image;

    try {
        const artist = await ArtistBL.uploadImage(req.params.id, image);
        if(!artist) {
            return res.status(404).json({message: 'The artist could not be updated'});
        }
        return res.status(200).json({artist});
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was an error while updating the artist'});
    }
});

api.get('/get-artist-image/:imageFile', Auth.verifyAuth, async (req, res) => {
    try {
        const filePath = await ArtistBL.getImageFile(req.params.imageFile);
        if(!filePath) {
            return res.status(404).json({message: 'The image was not founded'});
        }
        return res.sendFile(filePath);
    } catch(error) {
        return res.status(500).json({message: 'There was an error while reading the image'});
    }
});

module.exports = api;
