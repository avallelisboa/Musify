'use strict';

const fs = require('fs');
const path = require('path');
const Album = require('../businessLayer/entities/Album');

function findById(albumId) {
    return Album.findById(albumId).populate({path: 'artist'}).exec();
}

function findByArtist(artistId) {
    return Album.find({artist: artistId})
        .sort('year')
        .populate({path: 'artist'})
        .exec();
}

function save(albumData) {
    const album = new Album(albumData);
    return album.save();
}

function update(albumId, albumData) {
    return Album.findByIdAndUpdate(albumId, albumData).exec();
}

function remove(albumId) {
    return Album.findByIdAndRemove(albumId).exec();
}

function removeByArtist(artistId) {
    return Album.deleteMany({artist: artistId}).exec();
}

async function getImageFile(imageFile) {
    const filePath = path.resolve('./uploads/albums', imageFile);

    try {
        await fs.promises.access(filePath);
        return filePath;
    } catch(error) {
        if(error.code === 'ENOENT') return null;
        throw error;
    }
}

const AlbumDAO = {
    findById,
    findByArtist,
    save,
    update,
    remove,
    removeByArtist,
    getImageFile
};

module.exports = AlbumDAO;
