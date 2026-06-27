const express = require("express");
const { userInfo } = require("os");
const app = express();

const port = 3000;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

//method override method for patch
const methodOverride = require('method-override');
const { render } = require("ejs");
app.use(methodOverride('_method'));

app.use(express.urlencoded({ extended: true}));
// app.use(express.json());

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        id:uuidv4(),
        username:"kapil",
        content:"This is kapil Profile"
    },
    {
        id:uuidv4(),
        username:"tarun",
        content:"I love Job"
    },
    {
        id:uuidv4(),
        username:"nitesh",
        content:"I love Work"
    },
]

app.get("/posts",(req,res) =>{
    res.render("index.ejs",{posts});
})

//view all post -> create new -> form ->post
app.get("/posts/new",(req,res) =>{
    res.render("new.ejs");
})

app.post("/posts",(req,res) =>{
    let {username,content} = req.body;
    let id = uuidv4();
    posts.push({id,username,content});
    //use of redirect keyword
    res.redirect("/posts");
})


//show route
//using get route using specific id or specific post
app.get("/posts/:id",(req,res) =>{
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("show.ejs",{post});
})

//patch route to update specific post
app.patch("/posts/:id",(req,res) =>{
    let newContent = req.body;
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    post.content = newContent.content;
    res.redirect("/posts");
})

app.get("/posts/:id/edit",(req,res) =>{
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs",{post});
})

//delete Route
app.delete("/posts/:id",(req,res) =>{
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.render("index.ejs",{posts});
})

app.listen(port,() =>{
    console.log(`Listening to port : ${port}`);
});