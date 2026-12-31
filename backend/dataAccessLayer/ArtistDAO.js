'use strict';

const fs = require('fs');
const path = require('path');
const Artist = require('../businessLayer/entities/Artist');

function findById(artistId) {
    return Artist.findById(artistId).exec();
}

async function findAll(page, itemsPerPage) {
    const artists = await Artist.find()
        .sort('name')
        .skip((page - 1) * itemsPerPage)
        .limit(itemsPerPage)
        .exec();
    const total = await Artist.countDocuments().exec();

    return {artists, total};
}

function save(artistData) {
    const artist = new Artist(artistData);
    return artist.save();
}

function update(artistId, artistData) {
    return Artist.findByIdAndUpdate(artistId, artistData).exec();
}

function remove(artistId) {
    return Artist.findByIdAndRemove(artistId).exec();
}

async function getImageFile(imageFile) {
    const filePath = path.resolve('./uploads/artists', imageFile);

    try {
        await fs.promises.access(filePath);
        return filePath;
    } catch(error) {
        if(error.code === 'ENOENT') return null;
        throw error;
    }
}

const ArtistDAO = {
    findById,
    findAll,
    save,
    update,
    remove,
    getImageFile
};

module.exports = ArtistDAO;
