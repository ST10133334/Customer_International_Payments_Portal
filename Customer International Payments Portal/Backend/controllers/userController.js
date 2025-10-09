import User from '../models/user.js';

// Authenticated normal users
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error: ' + err.message})
    }
}

const updateMe = async (req, res) => {
    try {
        const update = {}
        if (req.body.username) update.username = req.body.username;
        if (req.body.email) update.email = req.body.email;
        // Prevent role / password updates
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: update },
            { new: true, runValidators: true, context: 'query' }
        ).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: err.message });
    }

}

// Authenticated admin users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        if (!users) {
            return res.status(404).json({ message: 'Users not found' });
        }
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' + err.message });
    }

}

const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' + err.message });
    }

}

const deleteUserById = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({message: 'User deleted successfully: ' + user});
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' + err.message });
    }

}

// Authenticated super admin users
const promoteUserToAdmin = async (req, res) => {

}

const demoteAdminToUser = async (req, res) => {

}

export default {
    getMe,
    updateMe,
    getAllUsers,
    getUserById,
    deleteUserById,
    promoteUserToAdmin,
    demoteAdminToUser
}