const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Provider = require("../models/Provider");
exports.createReview = async (req, res, next) => {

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

if(
booking.customer.toString() !==
req.user._id.toString()
){

return res.status(403).json({
success:false,
message:"Unauthorized"
});

}

if(
booking.bookingStatus !== "Completed"
){

return res.status(400).json({
success:false,
message:"Review allowed only after completion"
});

}

const exists = await Review.findOne({
booking: booking._id
});

if(exists){

return res.status(400).json({
success:false,
message:"Review already submitted"
});

}

const review = await Review.create({

booking: booking._id,

customer: req.user._id,

provider: booking.provider,

rating: req.body.rating,

comment: req.body.comment

});

await updateProviderRating(
booking.provider
);

res.status(201).json({
success:true,
review
});

}
catch(err){
next(err);
}
};

const updateProviderRating = async (
providerId
)=>{

const reviews = await Review.find({

provider:providerId

});

const total = reviews.reduce(

(sum,item)=>sum+item.rating,

0

);

const average =
reviews.length===0
?0
:total/reviews.length;

await Provider.findByIdAndUpdate(

providerId,

{

rating:average,

totalReviews:reviews.length

}

);

};

exports.getProviderReviews = async (
req,
res,
next
)=>{

try{

const reviews = await Review.find({

provider:req.params.providerId

})

.populate(

"customer",

"name avatar"

)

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

exports.deleteReview = async (
req,
res,
next
)=>{

try{

const review = await Review.findById(

req.params.id

);

if(!review){

return res.status(404).json({

success:false,

message:"Review not found"

});

}

const providerId = review.provider;

await review.deleteOne();

await updateProviderRating(
providerId
);

res.json({

success:true,

message:"Review deleted"

});

}

catch(err){

next(err);

}

};

