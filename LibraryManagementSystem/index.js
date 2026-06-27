const express = require('express');
const app = express();
const path = require('path');
const ejs = require('ejs');
const {connect} = require('http2');
const methodOverride = require('method-override');
const connection = require("./db/connection");

app.use(methodOverride("_method"));
app.use(express.urlencoded({entended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.get("/books",(req,res) =>{
    let q = `select * from books`;
    try{
        connection.query(q,(err,result) =>{
        if(err) throw err;
        // console.log(result);
        res.render("home.ejs",{result});    
        })
    }catch(err){
        console.log(err);
        res.send("some err in DB");
    }
});

app.get("/books/:id/edit",(req,res) =>{
    let {id} = req.params;
    let q2 = `select * from books where id = '${id}'`;
    try{
        connection.query(q2,(err,result) =>{
            if(err) throw err;
            let user = result[0];
            // res.send("successs");
            res.render("edit.ejs",{user});
        })
    }catch{
        console.log(err);
        res.send(`some err in DB`);
    }
});

app.patch("/books/:id",(req,res) =>{
    let {id} = req.params;
    let {title : newtitle,price : newprice,quantity : newquantity} = req.body;
    let q3 = `update books
                set title = '${newtitle}',
                price = '${newprice}',
                quantity = '${newquantity}'
                where id = '${id}'`;
    connection.query(q3,(err,result) =>{
        if(err) throw err;
        res.redirect("/books");
    })
})

app.delete("/books/:id",(req,res) =>{
    let { id } = req.params;
    let q4 = `delete from books where id = '${id}'`;
    connection.query(q4,(err,result) =>{
        if(err) throw err;
        res.redirect("/books");
    })
})

app.listen(8080,()=>{
    console.log("App is listening on 8080");
})