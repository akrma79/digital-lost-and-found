const Claim = require('../models/Claim');
const Item = require('../models/Item');

const createClaim = async (req, res) => {
    const { itemId, proofDescription, contactNumber } = req.body;

    const item = await Item.findById(itemId);

    if (!item) {
        res.status(404).json({ message: 'Item not found' });
        return;
    }

    const claim = new Claim({
        itemId,
        claimantId: req.user._id,
        proofDescription,
        contactNumber,
    });

    const createdClaim = await claim.save();
    res.status(201).json(createdClaim);
};

const getClaims = async (req, res) => {
    const claims = await Claim.find({}).populate('itemId claimantId', 'title name email');
    res.json(claims);
};

const updateClaimStatus = async (req, res) => {
    const { status } = req.body;

    const claim = await Claim.findById(req.params.id);

    if (claim) {
        claim.status = status;
        const updatedClaim = await claim.save();

        if (status === 'approved') {
            const item = await Item.findById(claim.itemId);
            item.status = 'claimed';
            await item.save();
        }

        res.json(updatedClaim);
    } else {
        res.status(404).json({ message: 'Claim not found' });
    }
};

module.exports = { createClaim, getClaims, updateClaimStatus };
