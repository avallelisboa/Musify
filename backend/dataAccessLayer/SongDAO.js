'use strict';

const fs = require('fs');
const path = require('path');
const Song = require('../businessLayer/entities/Song');

function findById(songId) {
    return Song.findById(songId).populate({path: 'album'}).exec();
}

function findByAlbum(albumId) {
    const filter = albumId ? {album: albumId} : {};

    return Song.find(filter)
        .sort('number')
        .populate({
            path: 'album',
            populate: {path: 'artist', model: 'Artist'}
        })
        .exec();
}

function save(songData) {
    const song = new Song(songData);
    return song.save();
}

function update(songId, songData) {
    return Song.findByIdAndUpdate(songId, songData).exec();
}

function remove(songId) {
    return Song.findByIdAndRemove(songId).exec();
}

function removeByAlbum(albumId) {
    return Song.deleteMany({album: albumId}).exec();
}

async function getSongFile(songFile) {
    const filePath = path.resolve('./uploads/songs', songFile);

    try {
        await fs.promises.access(filePath);
        return filePath;
    } catch(error) {
        if(error.code === 'ENOENT') return null;
        throw error;
    }
}

const SongDAO = {
    findById,
    findByAlbum,
    save,
    update,
    remove,
    removeByAlbum,
    getSongFile
};

module.exports = SongDAO;
