import { prisma } from '../utils/prisma.js';

// Select fields explicitly to never return the password
const USER_SAFE_SELECT = {
  id: true,
  email: true,
  name: true,
  role: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
};

export const getUsers = async (filters) => {
  const { role, isActive, page = 1, limit = 10 } = filters;
  
  const skip = (Number(page) - 1) * Number(limit);
  const take = Number(limit);

  const where = {};
  if (role) {
    where.role = role;
  }
  
  if (isActive !== undefined) {
    // string 'true' / 'false' from query params
    where.isActive = isActive === 'true' || isActive === true;
  }

  const [total, data] = await Promise.all([
    prisma.user.count({ where }),
    prisma.user.findMany({
      where,
      skip,
      take,
      select: USER_SAFE_SELECT,
      orderBy: { createdAt: 'desc' },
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

export const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: USER_SAFE_SELECT,
  });
  
  if (!user) {
    throw new Error('User not found');
  }
  
  return user;
};

export const updateUserRole = async (id, role) => {
  return prisma.user.update({
    where: { id },
    data: { role },
    select: USER_SAFE_SELECT,
  });
};

export const toggleUserStatus = async (id) => {
  // First get the user to know their current status
  const user = await prisma.user.findUnique({
    where: { id },
    select: { isActive: true },
  });
  
  if (!user) {
    throw new Error('User not found');
  }
  
  // Flip boolean and update
  return prisma.user.update({
    where: { id },
    data: { isActive: !user.isActive },
    select: USER_SAFE_SELECT,
  });
};

export const deleteUser = async (id) => {
  // Hard delete from DB
  return prisma.user.delete({
    where: { id },
    select: USER_SAFE_SELECT,
  });
};
