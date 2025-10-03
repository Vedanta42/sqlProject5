const {Sequelize,DataTypes} = require("sequelize");
const sequelize = require("../utils/dbConnection");

const department = sequelize.define("department", {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name:{
        type: DataTypes.STRING,
        allowNull:false,
    }

},{
    timestamps:false,
})

module.exports = department;