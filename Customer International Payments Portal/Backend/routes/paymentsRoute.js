import express from 'express';

const router = express.Router();

//Add a base route
router.get('/payment', (req, res) => {
    res.send('Welcome to the Customer International Payments Portal API payment route');
});

export default router;