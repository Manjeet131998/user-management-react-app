const searchBar = ({value, onChange})=>{
    return(
        <input
        type="text"
        placeholder=" 🔍 Search by name..."
        value={value}
        onChange={(e)=>onChange(e.target.value)}
        className=" w-full md:flex-1 border border-gray-300 rounded-lg px-4 py-3 shadow-sm focus: outline-none focus:ring-2 focus:right-blue-500"
        />
    );

};

export default searchBar;