const {Sequelize,DataTypes} = require("sequelize");
const sequelize = require("../utils/dbConnection");

const identitycard = sequelize.define("identitycard", {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    cardNo:{
        type: DataTypes.INTEGER,
        unique: true,
        allowNull: false,
    }
},{
    timestamps: false,
})

module.exports = identitycard;