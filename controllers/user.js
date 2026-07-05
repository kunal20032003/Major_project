const User = require("../models/user");

module.exports.renderSignupForm = (req,res) =>{
    res.render("user/signup.ejs");
}

module.exports.signup = async(req,res) =>{
  try{
      let {username,email,password} = req.body;
    const newUser = new User({email,username});
    const registeredUser = await User.register(newUser,password);
    console.log(registeredUser);
    req.login(registeredUser,(err) =>{
    if(err){
      return next(err);
    }
      req.flash("success","welcome to wanderlust");
    res.redirect("/listings");
    })
    
  }catch(e){
    req.flash("error",e.message);
    res.redirect("/signup");
  }
}

module.exports.renderLoginForm = (req,res) =>{
    res.render("user/login.ejs");
}

module.exports.login = async(req,res) =>{
    req.flash("success","Welcome to wanderlust ! you are logged in");
    let redirecturl = res.locals.redirectUrl || "/listings";
    res.redirect(redirecturl);
}

module.exports.logout = (req,res,next) =>{
  req.logOut((err) =>{
    if(err){
     return next(err);
    }
    req.flash("success","you are logged out!");
    res.redirect("/listings");
});
};