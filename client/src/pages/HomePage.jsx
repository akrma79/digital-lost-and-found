import React, { useState, useEffect } from 'react';
import { getItems } from '../services/itemService';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [keyword, setKeyword] = useState('');
    const [type, setType] = useState('');
    const [category, setCategory] = useState('');

    useEffect(() => {
        const fetchItems = async () => {
            try {
                setLoading(true);
                const params = { keyword, type, category };
                const itemsData = await getItems(params);
                setItems(itemsData);
            } catch (err) {
                setError('Failed to fetch items');
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, [keyword, type, category]);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Lost & Found Items</h1>
            <div className="flex mb-4 space-x-4">
                <input
                    type="text"
                    placeholder="Search by keyword..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="px-3 py-2 border rounded w-full"
                />
                <select value={type} onChange={(e) => setType(e.target.value)} className="px-3 py-2 border rounded">
                    <option value="">All Types</option>
                    <option value="lost">Lost</option>
                    <option value="found">Found</option>
                </select>
                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="px-3 py-2 border rounded"
                />
            </div>
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item) => (
                    <div key={item._id} className="bg-white p-4 rounded shadow">
                        <img src={item.imageUrl || 'https://via.placeholder.com/150'} alt={item.title} className="w-full h-48 object-cover mb-4 rounded"/>
                        <h2 className="text-xl font-bold">{item.title}</h2>
                        <p className="text-gray-600">{item.description}</p>
                        <div className="mt-4 flex justify-between items-center">
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${item.type === 'lost' ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>
                                {item.type}
                            </span>
                            <Link to={`/item/${item._id}`} className="text-blue-500 hover:underline">
                                View Details
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomePage;
