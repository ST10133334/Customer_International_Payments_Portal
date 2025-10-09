import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores.'],
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[a-z0-9]+(?:\.(?!\.)[a-z0-9]+)*(?:\+[a-z0-9._-]+)?@gmail\.com$/i, 'Please enter a valid email address.'],
    },
    IDNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: [/^[a-zA-Z0-9]+$/, 'ID Number can only contain letters and numbers.'],
    },
    AccountNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: [/^[a-zA-Z0-9]+$/, 'Account Number can only contain letters and numbers.'],
    },
    password: {
        type: String,
        required: true,
        unique: true,
        minlength: 6,
    },
    role: {
        type: String,
        required: true,
        enum: ['user', 'admin', 'superadmin'],
        default: 'user',
    },
}, { timestamps: true });

//Hashing the users password
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10); // Higher the number, more secure but slower
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

//login password comparison. Goes into db and matches it on the hash
userSchema.methods.comparePassword = function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
}


const User = mongoose.model('User', userSchema)

export default User;