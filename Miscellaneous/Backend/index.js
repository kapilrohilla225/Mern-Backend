const express = require('express');
const app = express();

app.use(express.urlencoded({extended :true}))
app.use(express.json()); 

let port = 3000;

// app.get('/',(req,res) =>{
//     res.send("This is Home Page");
// })

// app.get('/register' ,(req,res) =>{
//     let {username,password} = req.query;
//     res.send(`Welcome Sir ${username}`);
// })

// app.post('/register' ,(req,res) =>{
//     console.log(req.body);
//     let {username,password} = req.body;
//     res.send(`Welcome Sir ${username}`);
// })


app.listen(port ,() =>{
    console.log(`Server is Listening On ${port}`);
})


