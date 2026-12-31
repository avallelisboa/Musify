'use strict';

const fs = require('fs');
const path = require('path');
const User = require('../businessLayer/entities/User');

function save(userData) {
    const user = new User(userData);
    return user.save();
}

function findByEmail(email) {
    return User.findOne({email}).exec();
}

function update(userId, userData) {
    return User.findByIdAndUpdate(userId, userData).exec();
}

async function getImageFile(imageFile) {
    const filePath = path.resolve('./uploads/users', imageFile);

    try {
        await fs.promises.access(filePath);
        return filePath;
    } catch(error) {
        if(error.code === 'ENOENT') return null;
        throw error;
    }
}

const UserDAO = {
    save,
    findByEmail,
    update,
    getImageFile
};

module.exports = UserDAO;
