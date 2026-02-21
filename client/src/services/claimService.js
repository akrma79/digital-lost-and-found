import API from './api';

export const createClaim = async (claimData) => {
    const { data } = await API.post('/claims', claimData);
    return data;
};

export const getClaims = async () => {
    const { data } = await API.get('/claims');
    return data;
};

export const updateClaimStatus = async (id, status) => {
    const { data } = await API.put(`/claims/${id}`, { status });
    return data;
};
