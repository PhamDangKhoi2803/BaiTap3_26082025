"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
exports.default = (sequelize) => {
    class User extends sequelize_1.Model {
        static associate(models) {
            // define association here
        }
    }
    User.init({
        email: sequelize_1.DataTypes.STRING,
        password: sequelize_1.DataTypes.STRING,
        firstName: sequelize_1.DataTypes.STRING,
        lastName: sequelize_1.DataTypes.STRING,
        address: sequelize_1.DataTypes.STRING,
        phoneNumber: sequelize_1.DataTypes.STRING,
        gender: sequelize_1.DataTypes.BOOLEAN,
        image: sequelize_1.DataTypes.STRING,
        roleId: sequelize_1.DataTypes.STRING,
        positionId: sequelize_1.DataTypes.STRING,
    }, {
        sequelize,
        modelName: 'User',
    });
    return User;
};
