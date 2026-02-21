import React, { useState, useEffect, useContext } from 'react';
import { getClaims, updateClaimStatus } from '../services/claimService';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminPanelPage = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [claims, setClaims] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user?.role !== 'admin') {
            navigate('/');
            return;
        }

        const fetchClaims = async () => {
            try {
                setLoading(true);
                const claimsData = await getClaims();
                setClaims(claimsData);
            } catch (err) {
                setError('Failed to fetch claims');
            } finally {
                setLoading(false);
            }
        };

        fetchClaims();
    }, [user, navigate]);

    const handleStatusUpdate = async (id, status) => {
        try {
            await updateClaimStatus(id, status);
            setClaims(claims.map(claim => claim._id === id ? { ...claim, status } : claim));
        } catch (err) {
            alert('Failed to update claim status');
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Admin Panel - Manage Claims</h1>
            <div className="bg-white shadow-md rounded my-6">
                <table className="min-w-full table-auto">
                    <thead>
                        <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                            <th className="py-3 px-6 text-left">Item</th>
                            <th className="py-3 px-6 text-left">Claimant</th>
                            <th className="py-3 px-6 text-center">Status</th>
                            <th className="py-3 px-6 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm font-light">
                        {claims.map((claim) => (
                            <tr key={claim._id} className="border-b border-gray-200 hover:bg-gray-100">
                                <td className="py-3 px-6 text-left whitespace-nowrap">{claim.itemId?.title || 'N/A'}</td>
                                <td className="py-3 px-6 text-left">{claim.claimantId?.name || 'N/A'}</td>
                                <td className="py-3 px-6 text-center">
                                    <span className={`py-1 px-3 rounded-full text-xs ${
                                        claim.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                                        claim.status === 'approved' ? 'bg-green-200 text-green-800' :
                                        'bg-red-200 text-red-800'
                                    }`}>
                                        {claim.status}
                                    </span>
                                </td>
                                <td className="py-3 px-6 text-center">
                                    {claim.status === 'pending' && (
                                        <div className="flex item-center justify-center">
                                            <button onClick={() => handleStatusUpdate(claim._id, 'approved')} className="w-4 mr-2 transform hover:text-purple-500 hover:scale-110">Approve</button>
                                            <button onClick={() => handleStatusUpdate(claim._id, 'rejected')} className="w-4 mr-2 transform hover:text-purple-500 hover:scale-110">Reject</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPanelPage;
