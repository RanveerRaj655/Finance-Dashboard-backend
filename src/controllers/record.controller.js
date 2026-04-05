import { 
  createRecord, 
  getRecords, 
  getRecordById, 
  updateRecord, 
  softDeleteRecord 
} from '../services/record.service.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const create = asyncHandler(async (req, res) => {
  const record = await createRecord(req.body, req.user.id);
  return res.status(201).json(record);
});

export const getAll = asyncHandler(async (req, res) => {
  const result = await getRecords(req.query);
  return res.status(200).json(result);
});

export const getOne = asyncHandler(async (req, res) => {
  try {
    const record = await getRecordById(req.params.id);
    return res.status(200).json(record);
  } catch (err) {
    throw new AppError(err.message, 404);
  }
});

export const update = asyncHandler(async (req, res) => {
  try {
    const record = await updateRecord(req.params.id, req.body);
    return res.status(200).json(record);
  } catch (err) {
    throw new AppError(err.message, 404);
  }
});

export const remove = asyncHandler(async (req, res) => {
  try {
    await softDeleteRecord(req.params.id);
    return res.status(204).send(); // No content response
  } catch (err) {
    throw new AppError(err.message, 404);
  }
});
