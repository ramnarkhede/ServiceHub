const crypto = require("crypto");

const Booking = require("../models/Booking");

const Payment = require("../models/Payment");

const razorpay = require("../config/razorpay");
exports.createOrder = async (req, res, next) => {

try{

const booking = await Booking.findById(
req.body.bookingId
);

if(!booking){

return res.status(404).json({

success:false,

message:"Booking not found"

});

}

const options={

amount:booking.totalAmount*100,

currency:"INR",

receipt:booking._id.toString()

};

const order=await razorpay.orders.create(
options
);

await Payment.create({

booking:booking._id,

customer:req.user._id,

amount:booking.totalAmount,

razorpayOrderId:order.id

});

res.json({

success:true,

order

});

}

catch(err){

next(err);

}

};

exports.verifyPayment = async (req,res,next)=>{

try{

const{

razorpay_order_id,

razorpay_payment_id,

razorpay_signature

}=req.body;

const generatedSignature=

crypto

.createHmac(

"sha256",

process.env.RAZORPAY_KEY_SECRET

)

.update(

razorpay_order_id+"|"+razorpay_payment_id

)

.digest("hex");

if(

generatedSignature!==razorpay_signature

){

return res.status(400).json({

success:false,

message:"Payment verification failed"

});

}

const payment=

await Payment.findOne({

razorpayOrderId:razorpay_order_id

});

payment.razorpayPaymentId=

razorpay_payment_id;

payment.razorpaySignature=

razorpay_signature;

payment.status="Paid";

await payment.save();

const booking=

await Booking.findById(payment.booking);

booking.paymentStatus="Paid";

await booking.save();

res.json({

success:true,

message:"Payment Successful"

});

}

catch(err){

next(err);

}

};

exports.getPaymentHistory=async(req,res,next)=>{

try{

const payments=

await Payment.find({

customer:req.user._id

})

.populate({

path:"booking",

populate:{

path:"service"

}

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