const express = require('express');
const path = require("path");
const app = express();

const port = 8080;

app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"/views"));

app.get('/home',(req,res) =>{
    res.render("home")
})

app.get("/ig/:username",(req,res) =>{
    let {username} = req.params;
    const instaData = require("./data.json");
    let data = instaData[username];
    console.log(data);
    if(data){
        res.render("instagram.ejs",{data})
    }
    else{
        res.render("noAccount.ejs");
    }
    })

app.get('/dice',(req,res) =>{
    let diceVal = Math.floor(Math.random() * 6) + 1;
    res.render("rolldice", {num:diceVal});
})

app.listen(port, () =>{
    console.log(`Listening Port on ${port}`);
})


   

