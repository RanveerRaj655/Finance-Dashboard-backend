import { prisma } from '../utils/prisma.js';

export const getSummary = async (filters = {}) => {
  const { startDate, endDate } = filters;
  
  const where = { isDeleted: false };
  if (startDate || endDate) {
    where.date = {};
    if (startDate) where.date.gte = new Date(startDate);
    if (endDate) where.date.lte = new Date(endDate);
  }

  const aggregates = await prisma.financialRecord.groupBy({
    by: ['type'],
    where,
    _sum: { amount: true },
    _count: { id: true },
  });

  let totalIncome = 0;
  let totalExpenses = 0;
  let recordCount = 0;

  aggregates.forEach(agg => {
    const amount = agg._sum.amount || 0;
    if (agg.type === 'INCOME') {
      totalIncome = amount;
    } else if (agg.type === 'EXPENSE') {
      totalExpenses = amount;
    }
    recordCount += agg._count.id;
  });

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    recordCount,
  };
};

export const getCategoryBreakdown = async (type) => {
  const where = { isDeleted: false };
  if (type) {
    where.type = type;
  }

  const aggregates = await prisma.financialRecord.groupBy({
    by: ['category'],
    where,
    _sum: { amount: true },
    _count: { id: true },
    orderBy: { _sum: { amount: 'desc' } }
  });

  return aggregates.map(agg => ({
    category: agg.category,
    total: agg._sum.amount || 0,
    count: agg._count.id,
  }));
};

export const getMonthlyTrend = async (year) => {
  const currentYear = year ? Number(year) : new Date().getFullYear();
  const startDate = new Date(`${currentYear}-01-01T00:00:00.000Z`);
  const endDate = new Date(`${currentYear}-12-31T23:59:59.999Z`);

  const records = await prisma.financialRecord.findMany({
    where: {
      isDeleted: false,
      date: { gte: startDate, lte: endDate },
    },
    select: { amount: true, type: true, date: true },
  });

  // Initialize 12 months with zeros
  const monthlyData = {};
  for (let i = 1; i <= 12; i++) {
    const monthStr = `${currentYear}-${String(i).padStart(2, '0')}`;
    monthlyData[monthStr] = { month: monthStr, income: 0, expenses: 0, net: 0 };
  }

  // Populate data
  records.forEach((record) => {
    // using UTC methods to match ISO creation stability
    const monthStr = `${record.date.getUTCFullYear()}-${String(record.date.getUTCMonth() + 1).padStart(2, '0')}`;
    if (monthlyData[monthStr]) {
      if (record.type === 'INCOME') {
        monthlyData[monthStr].income += record.amount;
        monthlyData[monthStr].net += record.amount;
      } else if (record.type === 'EXPENSE') {
        monthlyData[monthStr].expenses += record.amount;
        monthlyData[monthStr].net -= record.amount;
      }
    }
  });

  return Object.values(monthlyData);
};

export const getRecentActivity = async (limit = 10) => {
  return prisma.financialRecord.findMany({
    where: { isDeleted: false },
    orderBy: { date: 'desc' },
    take: Number(limit),
  });
};
