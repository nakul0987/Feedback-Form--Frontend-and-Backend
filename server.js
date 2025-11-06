const express= require("express");
const app=express();
const path=require("path");

const port = 2100;

app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.post('/submit',(req,res)=>{
    const {name,email,message}=req.body;
    res.render("thankYou.ejs",{name,email,message});
    console.log(message);
});

app.get('/feedback',(req,res)=>{
    res.render('form.ejs')
});

app.get('/',(req,res)=>{
    res.render('home.ejs');
});

app.listen(port,()=>{
    console.log(`listening to ${port}`);
});
