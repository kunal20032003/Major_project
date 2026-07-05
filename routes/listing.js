const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner,validateSchema} = require("../middleware.js");
const { populate } = require("../models/user.js");
const listingController = require("../controllers/listing.js");

const multer  = require('multer');
const {storage} = require("../cloudConfing.js");
const upload = multer({ storage });

router.get("/new",isLoggedIn,(req,res) =>{
    res.render("listings/new.ejs");
})

// new route:-

// router.post("/",isLoggedIn, validateSchema , wrapAsync(listingController.newRoute))
router.post("/",isLoggedIn,upload.single("listing[image]"),wrapAsync(listingController.newRoute),validateSchema)

// show route:- 

router.get("/",  wrapAsync(listingController.index));

// delete route:-

router.delete("/:id" ,isLoggedIn, isOwner, wrapAsync (listingController.deleteRoute))

// update route:-

router.put("/:id",isLoggedIn,isOwner,upload.single("listing[image]"), validateSchema , wrapAsync (listingController.updateRoute))

// edit route:-

router.get("/:id/edit",isLoggedIn,isOwner ,  wrapAsync (listingController.editRoute))

// show route:-

router.get("/:id"  , wrapAsync (listingController.showRoute))

module.exports = router;
