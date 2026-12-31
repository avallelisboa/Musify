'use strict';

const express = require('express');
const multiparty = require('connect-multiparty');
const Auth = require('../middlewares/authenticate');
const SongBL = require('../businessLayer/bl/SongBL');

const api = express.Router();
const upload = multiparty({uploadDir: './uploads/songs'});

api.get('/song/:id', Auth.verifyAuth, async (req, res) => {
    try {
        const song = await SongBL.getSong(req.params.id);
        if(!song) {
            return res.status(404).json({message: 'The song was not founded'});
        }
        return res.status(200).json({song, message: ''});
    } catch(error) {
        return res.status(500).json({
            message: 'There was an internal error at trying to find the song'
        });
    }
});

api.get('/songs/:albumid', Auth.verifyAuth, async (req, res) => {
    try {
        const songs = await SongBL.getSongs(req.params.albumid);
        if(!songs) {
            return res.status(404).json({message: 'There are no songs'});
        }
        return res.status(200).json({songs, message: ''});
    } catch(error) {
        return res.status(500).json({message: 'The song does not exist'});
    }
});

api.put('/song/id', Auth.verifyAuth, async (req, res) => {
    try {
        const song = await SongBL.updateSong(req.params.id, req.body);
        if(!song) {
            return res.status(404).json({message: 'The song could not be updated'});
        }
        return res.status(200).json({song, message: 'The song was updated correctly'});
    } catch(error) {
        return res.status(500).json({
            message: 'There was an internal error at trying to update the song'
        });
    }
});

api.post('/song', Auth.verifyAuth, async (req, res) => {
    try {
        const song = await SongBL.saveSong(req.body);
        if(!song) {
            return res.status(404).json({message: 'The song could not be saved'});
        }
        return res.status(200).json({song, message: 'The song was saved correctly'});
    } catch(error) {
        return res.status(500).json({message: 'There was an error at saving the song'});
    }
});

api.delete('/song/id', Auth.verifyAuth, async (req, res) => {
    try {
        const song = await SongBL.deleteSong(req.params.id);
        if(!song) {
            return res.status(404).json({message: 'There was an error at trying to update the song'});
        }
        return res.status(200).json({message: 'The song was deleted correctly'});
    } catch(error) {
        return res.status(500).json({message: 'There was an internal error'});
    }
});

api.post('/upload-song/:id', [Auth.verifyAuth, upload], async (req, res) => {
    const file = req.files && req.files.file;

    try {
        const song = await SongBL.uploadFile(req.params.id, file);
        if(!song) {
            return res.status(404).json({message: 'The album could not be updated'});
        }
        return res.status(200).json({song});
    } catch(error) {
        if(error instanceof TypeError) {
            return res.status(200).json({message: error.message});
        }
        return res.status(500).json({message: 'There was an error while updating the album'});
    }
});

api.get('/song-file/', Auth.verifyAuth, async (req, res) => {
    try {
        const filePath = await SongBL.getSongFile(req.params.songFile);
        if(!filePath) {
            return res.status(200).json({message: 'The audio file does not exist'});
        }
        return res.sendFile(filePath);
    } catch(error) {
        return res.status(500).json({message: 'There was an error while reading the audio file'});
    }
});

module.exports = api;
