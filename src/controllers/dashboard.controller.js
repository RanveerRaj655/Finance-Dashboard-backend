import {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrend,
  getRecentActivity
} from '../services/dashboard.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const summary = asyncHandler(async (req, res) => {
  const data = await getSummary(req.query);
  return res.status(200).json(data);
});

export const categories = asyncHandler(async (req, res) => {
  const data = await getCategoryBreakdown(req.query.type);
  return res.status(200).json(data);
});

export const trends = asyncHandler(async (req, res) => {
  const data = await getMonthlyTrend(req.query.year);
  return res.status(200).json(data);
});

export const recentActivity = asyncHandler(async (req, res) => {
  // Default limit to 10 if not provided
  const limit = req.query.limit || 10;
  const data = await getRecentActivity(limit);
  return res.status(200).json(data);
});
