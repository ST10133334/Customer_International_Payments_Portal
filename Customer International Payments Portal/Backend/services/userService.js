import User from '../models/user.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role }, JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const signupUser = async ({ username, email, IDNumber, AccountNumber, password }) => {
  // Check if user/email exists
  const existingUser = await User.findOne({ $or: [{ username }, { email }] });
  if (existingUser) {
    throw new Error('Username or email already in use');
  }

  // Create user
  const user = new User({ username, email, IDNumber, AccountNumber, password });
  await user.save();

  // Generate JWT
  const token = generateToken(user);
  return { user: { id: user._id, username: user.username, email: user.email, IDNumber: user.IDNumber, AccountNumber: user.AccountNumber, role: user.role }, token };
};

export const loginUser = async ({ username, password }) => {
  //check if user is in database
  const user = await User.findOne({ username });
  if (!user) {
    throw new Error('Invalid username, account number or password');
  }
  //compare inputed passwords with exisitng passwords in database
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new Error('Invalid username or password');
  }
  //generate JWT
  const token = generateToken(user);
  return { user: { id: user._id, username: user.username, email: user.email, IDNumber: user.IDNumber, AccountNumber: user.AccountNumber, role: user.role }, token };
}; 