const express = require ("express");
const db = require ("./utils/dbConnection");
const studentRoutes = require ("./routes/studentRoutes");
const app = express();

require("./models")

app.use(express.json());

app.get("/", (req, res)=> {
    res.send("Hello World!");
});


app.use("/students",studentRoutes);

db.sync({force:false}).then(()=>{
    app.listen(3000, ()=>{
    console.log("Server is running");
});
}).catch((error)=>{
    console.error(error);
})

