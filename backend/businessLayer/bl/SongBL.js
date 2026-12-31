'use strict';

const path = require('path');
const SongDAO = require('../../dataAccessLayer/SongDAO');

function getSong(songId) {
    return SongDAO.findById(songId);
}

function getSongs(albumId) {
    return SongDAO.findByAlbum(albumId);
}

function saveSong(params) {
    const songData = {
        number: params.number,
        name: params.number,
        duration: params.duration,
        file: null,
        album: params.album
    };

    return SongDAO.save(songData);
}

function updateSong(songId, songData) {
    return SongDAO.update(songId, songData);
}

function deleteSong(songId) {
    return SongDAO.remove(songId);
}

function uploadFile(songId, file) {
    if(!file) {
        throw new TypeError('You have not uploaded any file');
    }

    const fileName = path.basename(file.path);
    const extension = path.extname(fileName).slice(1);
    const allowedExtensions = ['mp3', 'ogg'];

    if(!allowedExtensions.includes(extension)) {
        throw new TypeError('The audio extension is not valid');
    }

    return SongDAO.update(songId, {file: fileName});
}

function getSongFile(songFile) {
    return SongDAO.getSongFile(songFile);
}

const SongBL = {
    getSong,
    getSongs,
    saveSong,
    updateSong,
    deleteSong,
    uploadFile,
    getSongFile
};

module.exports = SongBL;
