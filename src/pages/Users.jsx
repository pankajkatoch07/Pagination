import { useEffect, useState } from "react";
import Pagination from "../components/Pagination";

function Users() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");

    const USERS_PER_PAGE = 3;
    const [currentPage, setCurrentPage] = useState(1);

    const filteredUsers = users.filter((user) =>
       user.name.toLowerCase().includes(debouncedQuery.trim().toLowerCase())
    );

    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / USERS_PER_PAGE));
    const startIndex = (currentPage - 1) * USERS_PER_PAGE;
    const visibleUsers = filteredUsers.slice(startIndex, startIndex + USERS_PER_PAGE);


    useEffect(() => {
        async function fetchUsers() {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!res.ok) throw new Error("Failed to fetch users");
                const data = await res.json(); //conversion
                console.log(data);
                setUsers(data);
            }
            catch (error) {
                setError(error.message);
            } finally {
                setLoading(false); //inital state is true do we have to set it false when data arrives
            }
        }
        fetchUsers();
    }, []);
    useEffect(() => {
        const id = setTimeout(() => {
            setDebouncedQuery(query);
        }, 500);

        return () => clearTimeout(id);
    }, [query]);

    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedQuery]);



    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>

    return (
        <>
            <h1>Users</h1>
            <input
                type="text"
                placeholder="Search user..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <ul>
                {visibleUsers.map(user => (
                    <li key={user.id}>{user.name} - {user.email}</li>
                ))}
            </ul>

            {filteredUsers.length === 0 && <p>No users found</p>}

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </>
    )
}

export default Users;