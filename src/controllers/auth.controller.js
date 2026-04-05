import { prisma } from '../utils/prisma.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import { signToken } from '../utils/jwt.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const register = asyncHandler(async (req, res) => {
  const { email, password, name, role } = req.body;

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new AppError('User with this email already exists', 409);
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Create user
  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
      role 
    }
  });

  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;

  return res.status(201).json({ user: userWithoutPassword });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find user
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  // Compare passwords
  const isValid = await comparePassword(password, user.password);
  if (!isValid) {
    throw new AppError('Invalid email or password', 401);
  }

  // Sign JWT
  const token = signToken({ id: user.id, email: user.email, role: user.role });

  return res.status(200).json({ token });
});
