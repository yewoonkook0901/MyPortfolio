
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

function signToken(user) {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
}

export const signin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = signToken(user);
 
  res
    .cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: false })
    .json({ message: 'Signed in', token });
});

export const signout = asyncHandler(async (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Signed out' });
});
