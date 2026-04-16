const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "workspace@123",
  database: "hrms"
});
db.connect((err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});
const express=require("express");
const cors=require("cors");
const app=express();

app.use(cors());
app.use(express.json())

app.post("/punch-in",(req,res) =>{
    const { employeeId }=req.body;

    const today = new Date().toISOString().split("T")[0];

    const query = `
    INSERT INTO attendance (employee_id, date, punch_in_time)
    VALUES (?, ?, NOW())
  `;
    db.query(query, [employeeId, today], (err, result) => {
    if (err) {
        console.log(err);
        return res.status(500).send("Error");
    }
    res.send("Punch In stored in DB");
    });
});

app.listen(5000, () =>{
    console.log("server running on port 5000")
});