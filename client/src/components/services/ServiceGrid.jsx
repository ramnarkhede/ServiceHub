import ServiceCard from "../cards/ServiceCard";

export default function ServiceGrid({

services

}){

return(

<div className="grid md:grid-cols-3 gap-8">

{

services.map(service=>(

<ServiceCard

key={service._id}

title={service.title}

city={service.city}

price={service.price}

/>

))

}

</div>

);

}