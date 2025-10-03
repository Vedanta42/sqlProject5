const Students = require("./students");
const IdentityCard = require("./identitycard");
const department = require("./department");

//one to one
Students.hasOne(IdentityCard);
IdentityCard.belongsTo(Students);

//one to many
department.hasMany(Students);
Students.belongsTo(department);

module.exports = {
    Students,
    IdentityCard,
    department
};