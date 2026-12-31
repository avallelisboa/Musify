'use strict';

const path = require('path');
const ArtistDAO = require('../../dataAccessLayer/ArtistDAO');
const AlbumDAO = require('../../dataAccessLayer/AlbumDAO');
const SongDAO = require('../../dataAccessLayer/SongDAO');

function getArtist(artistId) {
    return ArtistDAO.findById(artistId);
}

function getArtists(page) {
    const itemsPerPage = 3;
    return ArtistDAO.findAll(page, itemsPerPage);
}

function saveArtist(params) {
    if(!params) {
        throw new TypeError('You need to specify the parameters to register a new Artist');
    }

    const artistData = {
        name: params.name,
        description: params.description,
        image: null
    };

    return ArtistDAO.save(artistData);
}

function updateArtist(artistId, artistData) {
    return ArtistDAO.update(artistId, artistData);
}

async function deleteArtist(artistId) {
    const artist = await ArtistDAO.remove(artistId);
    const albums = await AlbumDAO.findByArtist(artistId);

    for(const album of albums) {
        await SongDAO.removeByAlbum(album._id);
    }
    await AlbumDAO.removeByArtist(artistId);

    return artist;
}

function uploadImage(artistId, image) {
    if(!image) {
        throw new TypeError('You have not uploaded any file');
    }

    const fileName = path.basename(image.path);
    const extension = path.extname(fileName).slice(1);
    const allowedExtensions = ['png', 'jpg', 'jpeg', 'gif'];

    if(!allowedExtensions.includes(extension)) {
        throw new TypeError('The image extension is not valid');
    }

    return ArtistDAO.update(artistId, {image: fileName});
}

function getImageFile(imageFile) {
    return ArtistDAO.getImageFile(imageFile);
}

const ArtistBL = {
    getArtist,
    getArtists,
    saveArtist,
    updateArtist,
    deleteArtist,
    uploadImage,
    getImageFile
};

module.exports = ArtistBL;
