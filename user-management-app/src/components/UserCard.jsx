const UserCard = ({user, onClick}) =>{
    return(
        <div onClick={()=>onClick(user)}
        className="bg-white rounded-xl shadow-md p-5 cursor-pointer hover:shadow-2xl hover:-translate-y-1
        transition-all duration-300 border border-gray-100 ">
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            <p className="text-gray-600 mt-2">
                📧{user.email}
                </p>
            <p className="text-blue-600 font-medium mt-2">
                🏢{user.company.name}
                </p>
        </div>
    );
};


export default UserCard;