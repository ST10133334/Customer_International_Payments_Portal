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
        match: [/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/, 'Please enter a valid address'],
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
}, {timestamps: true});

//Hashing the users password
userSchema.pre('save', async function(next){
    if(this.isModified('password'))return next();
    try{
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    }catch(err){
        next(err);
    }
});

//login password comparison. Goes into db and matches it on the hash
userSchema.method.comparePassword = function (candidatePassword){
    return bcrypt.compare(candidatePassword, this.password);
}


const User = mongoose.model('User', userSchema)

export default User;