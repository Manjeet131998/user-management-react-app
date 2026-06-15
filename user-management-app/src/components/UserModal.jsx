const UserModel = ({user, onClose})=>{
    if(!user) return null;

    return(
        <div className="fixed inset-0 bg-black/50 flex justify-center items-ceter z-50">
            <div className="bg-white rounded-xl shadow-2xl p-6 w- [90%] max-w-md relative ">
                <button onClick={onClose}
                className="absolute right-4 top-2 text-2xl hover:text-red-500">×</button>

                <h2 className="text-2xl font-bold mb-4">
                    {user.name}
                </h2>
                <p><strong>📧 Email:</strong>{user.email}</p>
                <p><strong>📞 Phone:</strong>{user.phone}</p>
                <p><strong>🌐 Website:</strong>{user.website}</p>
                <p><strong>🏢 Company:</strong>{user.company.name}</p>
            </div>

        </div>
    )
}


export default UserModel;