const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path  = require('path');
const ejs = require('ejs');
const { connect } = require('http2');
const methodOverride = require('method-override');

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.static(path.join(__dirname,"public")));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password:'Kapil123',
});

let createRandomUser =  function createRandomUser() {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}

app.get("/",(req,res) =>{
    let q = `select count(*) from user`;
    try{
    connection.query(q,(err,result) =>{
        if(err) throw err;
        let count = result[0]["count(*)"];
        res.render('home.ejs',{count});
        // connection.end();
        });
    }catch(err){
        console.log(err);
        res.send(`some err in DB `);
    }
});


//show user&data
app.get("/user",(req,res) =>{
    let q = `select * from user`;

    try{
    connection.query(q,(err,result) =>{
        if(err) throw err;
        // console.log(result);
        res.render("userdata.ejs", {result});
        // connection.end();
        });
    }catch(err){
        console.log(err);
        res.send(`some err in DB `);
    }
});

//edit route
app.get("/user/:id/edit",(req,res) =>{
    let {id} = req.params;
    let q = `select * from user where id='${id}'`;
    try{
    connection.query(q,(err,result) =>{
        if(err) throw err;
        // console.log(result[0]);
        let user = result[0];
        res.render('edit.ejs',{user});
        // connection.end();
        });
    }catch(err){
        console.log(err);
        res.send(`some err in DB `);
    }
})

//update route

app.patch("/user/:id",(req,res) =>{
    let {id} = req.params;
    let {password : formPass,username : newUsername} = req.body;
    let q = `select * from user where id='${id}'`;
    try{
    connection.query(q,(err,result) =>{
        if(err) throw err; 
        // console.log(result[0]);
        let user = result[0];
        if(formPass != user.password){
            res.send("wrong password");
        }
        else{
            let q2 = `update user set username = '${newUsername}' where id = '${id}'`;
            connection.query(q2,(err,result) =>{
                if(err) throw err;
                // res.send(result);
                // console.log(req.body);
                console.log(newUsername);
                res.redirect("/user");
            });
        }
        // connection.end();
        });
    }catch(err){
        console.log(err);
        res.send(`some err in DB `);
    }
})

app.get("/user/:id/delete", (req, res) => {
    let { id } = req.params;

    let q = "SELECT * FROM user WHERE id=?";

    connection.query(q, [id], (err, result) => {
        if (err) return res.send("Database Error");

        let user = result[0];
        res.render("deleteUser.ejs", { user });
    });
});

app.delete("/user/:id/delete", (req, res) => {
    let { id } = req.params;
    let { password: formPass } = req.body;

    let q1 = "SELECT * FROM user WHERE id = ?";

    connection.query(q1, [id], (err, result) => {
        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        if (result.length === 0) {
            return res.send("User not found");
        }

        let user = result[0];

        if (formPass !== user.password) {
            return res.send("Wrong Password");
        }

        let q2 = "DELETE FROM user WHERE id = ?";

        connection.query(q2, [id], (err, result) => {
            if (err) {
                console.log(err);
                return res.send("Database Error");
            }

            res.redirect("/user");
        });
    });
});

app.listen(8080, () =>{
    console.log("server is listening to port 8080");
})





// let q = "insert into user (id,username,email,password) values ?";
// let data = [];
// for(let i=0;i<100;i++){
//     data.push(createRandomUser());
// }

// try{
// connection.query(q,[data],(err,result) =>{
//     if(err) throw err;
//     console.log(result);
//     });
// }catch(err){
//     console.log(err);
// }




