export default function FilterBar({

    categories,

    value,

    onChange

}){

return(

<select

className="border rounded p-3"

value={value}

onChange={onChange}

>

<option value="">All</option>

{

categories.map(category=>(

<option

key={category}

value={category}

>

{category}

</option>

))

}

</select>

);

}