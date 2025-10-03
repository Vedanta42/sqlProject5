const express = require("express");
const studentController = require("../controllers/studentController");
const router = express.Router();

router.post("/add",studentController.addEntries);

router.put("/update/:id",studentController.updateEntries);

router.delete("/delete/:id",studentController.deleteEntries);

router.post("/addingStudentWithCard",studentController.addingValuestoStudentAndIndentityTable)

module.exports = router;