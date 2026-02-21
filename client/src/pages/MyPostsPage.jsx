import React, { useState, useEffect, useContext } from 'react';
import { getItems, deleteItem } from '../services/itemService';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';

const MyPostsPage = () => {
    const { user } = useContext(AuthContext);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchItems = async () => {
            try {
                setLoading(true);
                // This is a simplified implementation. In a real app, you'd have a dedicated endpoint
                // to get items for a specific user. Here, we fetch all and filter on the client.
                const allItems = await getItems({});
                const userItems = allItems.filter(item => item.userId === user._id);
                setItems(userItems);
            } catch (err) {
                setError('Failed to fetch your posts');
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchItems();
        }
    }, [user]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await deleteItem(id);
                setItems(items.filter(item => item._id !== id));
            } catch (err) {
                alert('Failed to delete item');
            }
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">My Posts</h1>
            <div className="space-y-4">
                {items.map((item) => (
                    <div key={item._id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold">{item.title}</h2>
                            <p className="text-gray-600">{item.status}</p>
                        </div>
                        <div>
                            <Link to={`/item/${item._id}`} className="text-blue-500 hover:underline mr-4">View</Link>
                            {/* In a real app, you would have an edit page */}
                            {/* <Link to={`/edit-item/${item._id}`} className="text-yellow-500 hover:underline mr-4">Edit</Link> */}
                            <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:underline">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyPostsPage;
