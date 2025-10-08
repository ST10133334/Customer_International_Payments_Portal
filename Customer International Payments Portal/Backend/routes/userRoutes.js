import express from 'express';

const router = express.Router();

//Add a base route
router.get('/create', (req, res) => {
    res.send('Welcome to the Customer International Payments Portal API USer route');
});

export default router;