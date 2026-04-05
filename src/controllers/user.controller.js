import {
  getUsers,
  getUserById,
  updateUserRole,
  toggleUserStatus,
  deleteUser
} from '../services/user.service.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const list = asyncHandler(async (req, res) => {
  const result = await getUsers(req.query);
  return res.status(200).json(result);
});

export const getOne = asyncHandler(async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    return res.status(200).json(user);
  } catch (error) {
    throw new AppError(error.message, 404);
  }
});

export const updateRole = asyncHandler(async (req, res) => {
  try {
    const { role } = req.body;
    const user = await updateUserRole(req.params.id, role);
    return res.status(200).json(user);
  } catch (error) {
    // Usually mapping these runtime failures as Not Found instead of validation (validation handled prior)
    throw new AppError(error.message, 404);
  }
});

export const toggleStatus = asyncHandler(async (req, res) => {
  try {
    const user = await toggleUserStatus(req.params.id);
    return res.status(200).json(user);
  } catch (error) {
    throw new AppError(error.message, 404);
  }
});

export const remove = asyncHandler(async (req, res) => {
  // Cannot delete yourself
  if (req.user.id === req.params.id) {
    throw new AppError('Cannot delete yourself', 403);
  }
  
  try {
    await deleteUser(req.params.id);
    return res.status(204).send(); // No content success
  } catch (error) {
    throw new AppError('User not found or already deleted', 404);
  }
});
