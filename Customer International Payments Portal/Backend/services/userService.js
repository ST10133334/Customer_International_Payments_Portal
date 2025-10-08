import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role }, JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const signupUser = async ({ username, email, password }) => {
  // Check if user/email exists
  const existingUser = await User.findOne({ $or: [{ email }, { username }] });
  if (existingUser) {
    throw new Error('Username or email already in use');
  }

  // Create user
  const user = new User({ username, email, password });
  await user.save();

  // Generate JWT
  const token = generateToken(user);
  return { user: { id: user._id, username: user.username, email: user.email, role: user.role }, token };
};

export const loginUser = async ({ email, password }) => {
    //check if user is in database
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error('Invalid email or password');
  }
  //compare inputed passwords with exisitng passwords in database
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }
  //generate JWT
  const token = generateToken(user);
  return { user: { id: user._id, username: user.username, email: user.email, role: user.role }, token };
}; 