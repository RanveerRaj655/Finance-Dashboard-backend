import { prisma } from '../utils/prisma.js';

export const createRecord = async (data, userId) => {
  return prisma.financialRecord.create({
    data: {
      ...data,
      createdById: userId,
    },
  });
};

export const getRecords = async (filters) => {
  const { type, category, startDate, endDate, page = 1, limit = 10 } = filters;
  
  const skip = (Number(page) - 1) * Number(limit);
  const take = Number(limit);

  const where = {
    isDeleted: false,
  };

  if (type) where.type = type;
  if (category) where.category = category;
  
  if (startDate || endDate) {
    where.date = {};
    if (startDate) where.date.gte = new Date(startDate);
    if (endDate) where.date.lte = new Date(endDate);
  }

  const [total, data] = await Promise.all([
    prisma.financialRecord.count({ where }),
    prisma.financialRecord.findMany({
      where,
      skip,
      take,
      orderBy: { date: 'desc' },
    }),
  ]);

  return {
    data,
    total,
    page: Number(page),
    limit: take,
    totalPages: Math.ceil(total / take),
  };
};

export const getRecordById = async (id) => {
  const record = await prisma.financialRecord.findFirst({
    where: { id, isDeleted: false },
  });
  
  if (!record) {
    throw new Error('Record not found or has been deleted');
  }
  
  return record;
};

export const updateRecord = async (id, data) => {
  // Ensure the record exists and is not deleted
  await getRecordById(id);
  
  return prisma.financialRecord.update({
    where: { id },
    data,
  });
};

export const softDeleteRecord = async (id) => {
  // Ensure the record exists and is not deleted
  await getRecordById(id);
  
  return prisma.financialRecord.update({
    where: { id },
    data: { isDeleted: true },
  });
};
