const Booking = require("../models/Booking");
const Provider = require("../models/Provider");
const Service = require("../models/Service");

exports.createBooking = async (req, res, next) => {

try {

const service = await Service.findById(
req.body.serviceId
);

if(!service){

return res.status(404).json({
success:false,
message:"Service not found"
});

}

const alreadyBooked = await Booking.findOne({

provider: service.provider,

bookingDate: req.body.bookingDate,

bookingTime: req.body.bookingTime,

bookingStatus:{
$in:["Pending","Accepted"]
}

});

if(alreadyBooked){

return res.status(400).json({
success:false,
message:"Time slot already booked"
});

}

const booking = await Booking.create({

customer:req.user._id,

provider:service.provider,

service:service._id,

bookingDate:req.body.bookingDate,

bookingTime:req.body.bookingTime,

address:req.body.address,

notes:req.body.notes,

totalAmount:service.price

});

res.status(201).json({

success:true,

booking

});

}

catch(err){

next(err);

}

};

exports.getMyBookings = async (req,res,next)=>{

try{

const bookings=await Booking.find({

customer:req.user._id

})

.populate("service")

.populate({

path:"provider",

populate:{

path:"user",

select:"name avatar phone"

}

})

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

exports.getProviderBookings=async(req,res,next)=>{

try{

const provider=await Provider.findOne({

user:req.user._id

});

const bookings=await Booking.find({

provider:provider._id

})

.populate("customer","name phone")

.populate("service")

.sort({

bookingDate:1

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

exports.updateBookingStatus=async(req,res,next)=>{

try{

const provider=await Provider.findOne({

user:req.user._id

});

const booking=await Booking.findOne({

_id:req.params.id,

provider:provider._id

});

if(!booking){

return res.status(404).json({

success:false,

message:"Booking not found"

});

}

booking.bookingStatus=req.body.status;

await booking.save();

res.json({

success:true,

booking

});

}

catch(err){

next(err);

}

};

exports.cancelBooking=async(req,res,next)=>{

try{

const booking=await Booking.findOne({

_id:req.params.id,

customer:req.user._id

});

if(!booking){

return res.status(404).json({

success:false,

message:"Booking not found"

});

}

booking.bookingStatus="Cancelled";

await booking.save();

res.json({

success:true,

message:"Booking cancelled"

});

}

catch(err){

next(err);

}

};