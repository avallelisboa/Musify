'use strict';

const path = require('path');
const AlbumDAO = require('../../dataAccessLayer/AlbumDAO');

function getAlbum(albumId) {
    if(!albumId) {
        throw new TypeError('You must specify the id of the album');
    }

    return AlbumDAO.findById(albumId);
}

function getAlbums(artistId) {
    if(!artistId) {
        throw new TypeError('You must specify the id of the artist');
    }

    return AlbumDAO.findByArtist(artistId);
}

function saveAlbum(params) {
    if(!params) {
        throw new TypeError('You must include in the body the data about the album');
    }

    const albumData = {
        title: params.title,
        description: params.description,
        year: params.year,
        image: null,
        artist: params.artist
    };

    return AlbumDAO.save(albumData);
}

function updateAlbum(albumId, albumData) {
    return AlbumDAO.update(albumId, albumData);
}

function deleteAlbum(albumId) {
    return AlbumDAO.remove(albumId);
}

function uploadImage(albumId, image) {
    if(!image) {
        throw new TypeError('You have not uploaded any file');
    }

    const fileName = path.basename(image.path);
    const extension = path.extname(fileName).slice(1);
    const allowedExtensions = ['png', 'jpg', 'jpeg', 'gif'];

    if(!allowedExtensions.includes(extension)) {
        throw new TypeError('The image extension is not valid');
    }

    return AlbumDAO.update(albumId, {image: fileName});
}

function getImageFile(imageFile) {
    return AlbumDAO.getImageFile(imageFile);
}

const AlbumBL = {
    getAlbum,
    getAlbums,
    saveAlbum,
    updateAlbum,
    deleteAlbum,
    uploadImage,
    getImageFile
};

module.exports = AlbumBL;
