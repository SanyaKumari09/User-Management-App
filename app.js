const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user')

app.use(express.json());
app.use(express.urlencoded({extended:"true"}));
app.use(express.static(path.join(__dirname,'public')));
app.set("view engine", "ejs");

app.get('/',function(req,res){
    //This will render/view the data of index.ejs pages.
    res.render("index");
});

app.get('/read', async(req,res)=>{
    //We dont directly want to render the read page, first display all users
    let allUsers = await userModel.find();
    //This will render/view the data of read.ejs pages.
    // console.log(allUsers);
    res.render("read",{users:allUsers});
});

app.get('/delete/:id', async(req,res)=>{
    let users = await userModel.findOneAndDelete({_id : req.params.id});
    res.redirect('/read');
});

app.get('/edit/:userid', async(req,res)=>{
    let users = await userModel.findOne({_id : req.params.userid});
    res.render("edit", {users});
});

app.post('/update/:userid', async(req,res)=>{
     // Destructuring from req.body
    let{name,email,image} = req.body;
    // To get updated user write ==> new:true
    let users = await userModel.findOneAndUpdate({_id : req.params.userid}, {name,email,image}, {new:true});
    res.redirect("/read");
});

app.post('/create',async (req,res)=>{
    // Destructuring from req.body
    let{name,email,image, p} = req.body;

    let newUser = await userModel.create({
        //name1:name1 can only be written as name1
        name,
        email, 
        image
    });
     
    // After creating user we want to redirect to our read page
    res.redirect("/read");
});

app.listen(3000, function(req,res){
    console.log("Server is running on PORT 3000");
});