"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const index_1 = __importDefault(require("../models/index"));
const salt = bcryptjs_1.default.genSaltSync(10);
const createNewUser = async (data) => {
    try {
        const hashPasswordFromBcrypt = await hashUserPassword(data.password);
        await index_1.default.User.create({
            email: data.email,
            password: hashPasswordFromBcrypt,
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
            phoneNumber: data.phoneNumber,
            gender: data.gender === '1' ? true : false,
            roleId: data.roleId
        });
        return 'OK create a new user successfull';
    }
    catch (e) {
        throw e;
    }
};
const hashUserPassword = async (password) => {
    try {
        const hashPassword = await bcryptjs_1.default.hash(password, salt);
        return hashPassword;
    }
    catch (e) {
        throw e;
    }
};
const getAllUser = async () => {
    try {
        const users = await index_1.default.User.findAll({
            raw: true,
        });
        return users;
    }
    catch (e) {
        throw e;
    }
};
const getUserInfoById = async (userId) => {
    try {
        const user = await index_1.default.User.findOne({
            where: { id: userId },
            raw: true
        });
        if (user) {
            return user;
        }
        else {
            return [];
        }
    }
    catch (e) {
        throw e;
    }
};
const updateUser = async (data) => {
    try {
        const user = await index_1.default.User.findOne({
            where: { id: data.id }
        });
        if (user) {
            user.firstName = data.firstName;
            user.lastName = data.lastName;
            user.address = data.address;
            await user.save();
            const allusers = await index_1.default.User.findAll();
            return allusers;
        }
        return [];
    }
    catch (e) {
        throw e;
    }
};
const deleteUserById = async (userId) => {
    try {
        const user = await index_1.default.User.findOne({
            where: { id: userId }
        });
        if (user) {
            await user.destroy();
        }
    }
    catch (e) {
        throw e;
    }
};
exports.default = {
    createNewUser,
    getAllUser,
    getUserInfoById,
    updateUser,
    deleteUserById
};
