import { useEffect,useState } from "react";

import { useDispatch,useSelector } from "react-redux";

import { fetchServices } from "../../features/services/serviceThunk";

import Loading from "../../components/services/Loading";

import SearchBar from "../../components/services/SearchBar";

import FilterBar from "../../components/services/FilterBar";

import ServiceGrid from "../../components/services/ServiceGrid";

export default function Services(){

const dispatch=useDispatch();

const{

services,

loading

}=useSelector(

state=>state.services

);

const[search,setSearch]=useState("");

const[category,setCategory]=useState("");

useEffect(()=>{

dispatch(fetchServices());

},[]);

const filtered=

services.filter(service=>{

const matchesSearch=

service.title

.toLowerCase()

.includes(

search.toLowerCase()

);

const matchesCategory=

category===""||

service.category===category;

return matchesSearch&&matchesCategory;

});

const categories=[

...new Set(

services.map(

s=>s.category

)

)

];

if(loading){

return<Loading/>;

}

return(

<div className="max-w-7xl mx-auto py-10">

<h1 className="text-4xl font-bold mb-6">

Services

</h1>

<div className="flex gap-4 mb-8">

<SearchBar

value={search}

onChange={e=>

setSearch(e.target.value)

}

/>

<FilterBar

categories={categories}

value={category}

onChange={e=>

setCategory(e.target.value)

}

/>

</div>

<ServiceGrid

services={filtered}

/>

</div>

);

}