const db = require("../utils/dbConnection");
const Student = require("../models/students");
const IdentityCard = require("../models/identitycard");

const addEntries = async (req,res) => {
    try {
        const {email,name} = req.body;
        const student = await Student.create({
            email:email,
            name:name
        })
        res.status(201).send(`User with name ${name} is created`);
    } catch (error) {
        res.status(500).send(`Unable to make an entry`);
        console.log(error.message);
    }
}


const addingValuestoStudentAndIndentityTable = async (req,res) => {
    try {
        const student = await Student.create(req.body.student);
        const idCard = await IdentityCard.create({
            ...req.body.IdentityCard,
            StudentId: student.id,
        })
        res.status(201).json({student,idCard})
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}


const updateEntries = async (req,res) => {
    try {
        const {id} = req.params;
        const {name,email} = req.body;

        const student = await Student.findByPk(id);
        if(!student) {
            res.status(404).send("User not found")
        }
        student.name = name;
        student.email = email;
        await student.save();
        res.status(200).send("User has been updated");
    } catch (error) {
        res.status(500).send("User cannot be updated");
        console.log(error.message);
    }
}

const deleteEntries = async (req,res) => {

    try {
        const {id} = req.params;
        const student = await Student.destroy({
            where: {id:id}
        })
        if(!student) {
            res.status(404).send("User not found");
        }
        res.status(200).send("User is deleted");
    } catch (error) {
        res.status(500).send("Error encountred while deleting");
        console.log(error.message);
        
    }
}



module.exports = {
    addEntries,
    updateEntries,
    deleteEntries,
    addingValuestoStudentAndIndentityTable
}