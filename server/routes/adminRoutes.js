const express=require("express");

const router=express.Router();

const admin=require("../controllers/adminController");

const{

protect,

authorize

}=require("../middleware/authMiddleware");

router.use(

protect,

authorize("admin")

);

router.get(

"/dashboard",

admin.dashboard

);

router.get(

"/users",

admin.getUsers

);

router.put(

"/users/:id/block",

admin.blockUser

);

router.put(

"/providers/:id/approve",

admin.approveProvider

);

router.get(

"/bookings",

admin.getBookings

);

router.get(

"/payments",

admin.getPayments

);

router.get(

"/reviews",

admin.getReviews

);

module.exports=router;