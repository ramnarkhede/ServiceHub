export default function SearchBar({

    value,

    onChange

}){

    return(

<input

className="border rounded p-3 w-full"

placeholder="Search Service"

value={value}

onChange={onChange}

/>

    );

}