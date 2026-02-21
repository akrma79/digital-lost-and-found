import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="bg-gray-800 p-4 text-white">
            <div className="container mx-auto flex justify-between">
                <Link to="/" className="font-bold">Digital Lost & Found</Link>
                <div>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="mr-4">Dashboard</Link>
                            <Link to="/my-posts" className="mr-4">My Posts</Link>
                            {user.role === 'admin' && <Link to="/admin" className="mr-4">Admin</Link>}
                            <button onClick={logout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="mr-4">Login</Link>
                            <Link to="/signup">Signup</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
