import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { getItem } from '../services/itemService';
import { createClaim } from '../services/claimService';
import AuthContext from '../context/AuthContext';

const ItemDetailPage = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [proof, setProof] = useState('');
    const [contact, setContact] = useState('');

    useEffect(() => {
        const fetchItem = async () => {
            try {
                setLoading(true);
                const itemData = await getItem(id);
                setItem(itemData);
            } catch (err) {
                setError('Failed to fetch item');
            } finally {
                setLoading(false);
            }
        };

        fetchItem();
    }, [id]);

    const handleClaimSubmit = async (e) => {
        e.preventDefault();
        try {
            await createClaim({ itemId: id, proofDescription: proof, contactNumber: contact });
            alert('Claim submitted successfully!');
            setProof('');
            setContact('');
        } catch (err) {
            alert('Failed to submit claim');
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="text-red-500">{error}</p>;
    if (!item) return <p>Item not found.</p>;

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded shadow-md">
                <img src={item.imageUrl || 'https://via.placeholder.com/300'} alt={item.title} className="w-full h-64 object-cover mb-4 rounded"/>
                <h1 className="text-3xl font-bold">{item.title}</h1>
                <p className="text-gray-600 my-2">{item.description}</p>
                <p><strong>Category:</strong> {item.category}</p>
                <p><strong>Location:</strong> {item.location}</p>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${item.type === 'lost' ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>
                    {item.type}
                </span>

                {user && item.status === 'open' && (
                    <form onSubmit={handleClaimSubmit} className="mt-6">
                        <h2 className="text-2xl font-bold mb-4">Submit a Claim</h2>
                        <div className="mb-4">
                            <label className="block text-gray-700">Proof of Ownership</label>
                            <textarea
                                value={proof}
                                onChange={(e) => setProof(e.target.value)}
                                className="w-full px-3 py-2 border rounded"
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700">Contact Number</label>
                            <input
                                type="text"
                                value={contact}
                                onChange={(e) => setContact(e.target.value)}
                                className="w-full px-3 py-2 border rounded"
                                required
                            />
                        </div>
                        <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded">
                            Submit Claim
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ItemDetailPage;
