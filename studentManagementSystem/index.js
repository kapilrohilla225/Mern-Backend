const express = require('express');
const app = express();

const path = require('path');
const { v4: uuidv4 } = require('uuid');
const port = 3000;

const methodOverride = require('method-override');
const { render } = require("ejs");
app.use(methodOverride('_method'));

app.use(express.urlencoded({ extended: true}));
app.use(express.json());

app.use(express.static(path.join(__dirname,"public")));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

let students = [
  {
    id: uuidv4(),
    name: "Kapil",
    age: 20,
    course: "B.Tech CSE",
    marks: 85,
    status: "Active"
  },
  {
    id: uuidv4(),
    name: "Rahul",
    age: 21,
    course: "BCA",
    marks: 72,
    status: "Inactive"
  }
];

app.get("/students",(req,res) =>{
    res.render("students.ejs",{students});
}) 

app.get("/students/new",(req,res) =>{
    res.render("newStudent.ejs");
})

app.post("/students",(req,res) =>{

  let newstudent = {
    id : uuidv4(),
    ...req.body
  };
  students.push(newstudent);
  res.redirect("/students");
})

app.get("/students/:id",(req,res) =>{
    let { id } = req.params;
    console.log(id);
    let student = students.find((p) => p.id === id);
    res.render("viewStudent.ejs",{student});
})

app.get("/students/:id/edit",(req,res) =>{
    let { id } = req.params;
    let student = students.find((p) => p.id === id);
    res.render("studentEdit.ejs",{student});
})

app.patch("/students/:id/edit",(req,res) =>{
  let { id } = req.params;
  let student = students.find((p) => p.id === id);
  student.name = req.body.name;
  student.course = req.body.course;
  student.age = req.body.age;
  student.status = req.body.status;
  // console.log(student);
  // console.log(id);
  res.redirect("/students");
})

app.delete("/students/:id",(req,res) =>{
  let {id} = req.params;
  let student = students.find((p) => p.id === id);
  students = students.filter((p) => p.id != id);
  res.redirect("/students");
})

app.listen(port,() =>{
    console.log(`Server is Listening On ${port}`);
})