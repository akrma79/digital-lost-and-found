const express = require('express');
const {
    createClaim,
    getClaims,
    updateClaimStatus,
} = require('../controllers/claimController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, createClaim).get(protect, admin, getClaims);
router.route('/:id').put(protect, admin, updateClaimStatus);

module.exports = router;
