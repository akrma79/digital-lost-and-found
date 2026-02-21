import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const DashboardPage = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Welcome, {user?.name}!</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/post-item" className="bg-blue-500 text-white p-6 rounded shadow-md text-center hover:bg-blue-600">
                    <h2 className="text-2xl font-bold">Post a New Item</h2>
                </Link>
                <Link to="/my-posts" className="bg-green-500 text-white p-6 rounded shadow-md text-center hover:bg-green-600">
                    <h2 className="text-2xl font-bold">View My Posts</h2>
                </Link>
                <Link to="/" className="bg-gray-500 text-white p-6 rounded shadow-md text-center hover:bg-gray-600">
                    <h2 className="text-2xl font-bold">Browse All Items</h2>
                </Link>
            </div>
        </div>
    );
};

export default DashboardPage;
