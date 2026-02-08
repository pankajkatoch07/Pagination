import { useEffect, useState } from "react";

function Users() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const USERS_PER_PAGE = 3;
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.max(1, Math.ceil(users.length / USERS_PER_PAGE));
    const startIndex = (currentPage - 1) * USERS_PER_PAGE;
    const visibleUsers = users.slice(startIndex, startIndex + USERS_PER_PAGE);
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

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

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>

    return (
        <>
            <h1>current page</h1>
            <ul>
                {
                    visibleUsers.map((user) =>
                        <li key={user.id}>{user.name} , {user.email}</li>
                    )
                }
            </ul>
            <p>Page {currentPage} of {totalPages}</p>

            <button
                onClick={() => setCurrentPage(p => p - 1)}
                disabled={currentPage === 1}
            >
                Prev
            </button>

            {
                pages.map((page) => (

                    <button key={page}
                        onClick={() => setCurrentPage(page)}
                        disabled={page === currentPage}>
                        {page}
                    </button>

                ))
            }

            <button
                onClick={() => setCurrentPage(p => p + 1)}
                disabled={currentPage === totalPages}
            >
                Next
            </button>


        </>
    )
}

export default Users;