const SortButton = ({sortOrder, onToggle}) =>{
    return(
        < button
           onClick={onToggle}
           className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition duration-300">

            Sort: {sortOrder === "asc"
             ? " ⬆️Sort A -> Z"
              : " ⬇️ Sort Z -> A"} 
        </button>
    );
};

export default SortButton;