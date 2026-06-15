import { useState, useEffect} from "react";
import { fetchUsers} from "../api/userService";


const useUsers = () =>{
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const getUsers = async () =>{
        try {
            setLoading(true);
            setError("");

            const data = await fetchUsers();
            setUsers(data);
        } catch (err) {
            setError(err?.message || "Something Went Wrong");
        } finally {
            setLoading(false)
        }
    };

    useEffect(()=>{
        getUsers();
    }, []);

    return {
        users,
        loading,
        error,
        retry : getUsers,
    };
};

export default useUsers;