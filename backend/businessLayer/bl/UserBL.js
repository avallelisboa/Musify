'use strict';

const path = require('path');
const {promisify} = require('util');
const bcrypt = require('bcrypt-nodejs');
const jwt = require('../../services/jwt');
const UserDAO = require('../../dataAccessLayer/UserDAO');

async function register(params) {
    if(!params) {
        throw new TypeError('There are no parameters');
    }
    if(params.name == null || params.lastName == null || params.email == null) {
        throw new TypeError('The name, the last name and the email cannot be empty');
    }
    if(!params.password) {
        throw new TypeError('Enter the password');
    }

    const password = await promisify(bcrypt.hash)(params.password, null, null);
    const userData = {
        name: params.name,
        lastName: params.lastName,
        email: params.email,
        role: 'user',
        image: null,
        password
    };

    return UserDAO.save(userData);
}

async function login(params) {
    if(!params || params.email == null || params.password == null) {
        throw new TypeError('The email and the password cannot be empty');
    }

    const user = await UserDAO.findByEmail(params.email);
    if(!user) return null;

    const passwordMatches = await promisify(bcrypt.compare)(params.password, user.password);
    if(!passwordMatches) {
        throw new TypeError('The password is not correct');
    }

    return jwt.createToken(user);
}

function updateUser(userId, userData) {
    if(!userId) {
        throw new TypeError('You must enter the userId');
    }

    return UserDAO.update(userId, userData);
}

async function uploadImage(userId, image) {
    if(!image) {
        throw new TypeError('You have not uploaded any file');
    }

    const fileName = path.basename(image.path);
    const extension = path.extname(fileName).slice(1);
    const allowedExtensions = ['png', 'jpg', 'jpeg', 'gif'];

    if(!allowedExtensions.includes(extension)) {
        throw new TypeError('The image extension is not valid');
    }

    const user = await UserDAO.update(userId, {image: fileName});
    return {image: fileName, user};
}

function getImageFile(imageFile) {
    return UserDAO.getImageFile(imageFile);
}

const UserBL = {
    register,
    login,
    updateUser,
    uploadImage,
    getImageFile
};

module.exports = UserBL;
