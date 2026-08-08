const User = require("../models/User");
const Provider = require("../models/Provider");
const Booking = require("../models/Booking");
const Review = require("../models/Review");
const Payment = require("../models/Payment");

exports.dashboard = async (req, res, next) => {

try{

const users=await User.countDocuments();

const providers=await Provider.countDocuments();

const bookings=await Booking.countDocuments();

const revenue=await Payment.aggregate([
{
$match:{status:"Paid"}
},
{
$group:{
_id:null,
total:{$sum:"$amount"}
}
}
]);

res.json({

success:true,

dashboard:{

users,

providers,

bookings,

revenue:
revenue.length
?revenue[0].total
:0

}

});

}
catch(err){
next(err);
}

};

exports.getUsers = async (req,res,next)=>{

try{

const users=await User.find()

.select("-password")

.sort({

createdAt:-1

});

res.json({

success:true,

count:users.length,

users

});

}

catch(err){

next(err);

}

};

exports.blockUser=async(req,res,next)=>{

try{

const user=await User.findById(
req.params.id
);

if(!user){

return res.status(404).json({

success:false,

message:"User not found"

});

}

user.isBlocked=true;

await user.save();

res.json({

success:true,

message:"User blocked"

});

}

catch(err){

next(err);

}

};

exports.approveProvider=async(
req,
res,
next
)=>{

try{

const provider=
await Provider.findById(
req.params.id
);

if(!provider){

return res.status(404).json({

success:false,

message:"Provider not found"

});

}

provider.isApproved=true;

await provider.save();

res.json({

success:true,

message:"Provider approved"

});

}

catch(err){

next(err);

}

};

exports.getBookings=async(
req,
res,
next
)=>{

try{

const bookings=
await Booking.find()

.populate("customer","name")

.populate({

path:"provider",

populate:{
path:"user",
select:"name"
}

})

.populate("service","title")

.sort({

createdAt:-1

});

res.json({

success:true,

bookings

});

}

catch(err){

next(err);

}

};

exports.getPayments=async(
req,
res,
next
)=>{

try{

const payments=
await Payment.find()

.populate("customer","name")

.populate("booking")

.sort({

createdAt:-1

});

res.json({

success:true,

payments

});

}

catch(err){

next(err);

}

};

exports.getReviews=async(
req,
res,
next
)=>{

try{

const reviews=
await Review.find()

.populate("customer","name")

.sort({

createdAt:-1

});

res.json({

success:true,

reviews

});

}

catch(err){

next(err);

}

};