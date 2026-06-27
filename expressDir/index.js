const express = require('express');
const app = express();

let port = 3000;

app.listen(port, () =>{
    console.log(`app listening on port ${port}`);
});

app.get("/",(req,res) =>{
    res.send("This is Root path");
});

app.get("/home",(req,res) =>{
    res.send("This is Home Page");
});

// app.get('*',(req,res) =>{
//     res.send("This page not Found");
// });

app.post("/",(req,res) =>{
    res.send("This is POst Request");
});

app.get('/:username/:id',(req,res) =>{
    // console.log(req.params);
    res.send("username call");
})

app.get("/search",(req,res) =>{
    let { q } = req.query;
    res.send(`search results for query : ${q}`);
})

app.use((req,res) =>{
    console.log("request Received");
    // res.send("<h1>This is page </h1>");
    // res.send({
    //     name : "apple",
    //     color: "red",
    // });
    res.send("<h1>This is list</h1> <ul><li>one</li><li>Two</li><li>three</li></ul>")
})



