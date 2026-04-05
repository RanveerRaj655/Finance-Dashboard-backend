import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const generateRecords = (adminId) => {
  const records = [];
  const categories = ['Salary', 'Rent', 'Groceries', 'Marketing', 'Utilities', 'Investment'];
  
  // Create 20 random records
  for (let i = 0; i < 20; i++) {
    const isIncome = i % 3 === 0; // Approx 1/3 Income
    const type = isIncome ? 'INCOME' : 'EXPENSE';
    
    const amount = isIncome 
      ? Math.floor(Math.random() * 5000) + 2000 // 2000 to 7000 
      : Math.floor(Math.random() * 800) + 50;   // 50 to 850
      
    const category = categories[Math.floor(Math.random() * categories.length)];
    
    // Spread over the last 180 days (~ 6 months)
    const randomDaysAgo = Math.floor(Math.random() * 180);
    const date = new Date();
    date.setDate(date.getDate() - randomDaysAgo);

    records.push({
      amount: parseFloat(amount.toFixed(2)),
      type,
      category,
      date,
      notes: `Seed data mapping for ${category} records`,
      createdById: adminId,
    });
  }
  return records;
};

async function main() {
  console.log('Refreshing local environments...');
  await prisma.financialRecord.deleteMany();
  await prisma.user.deleteMany();

  console.log('Generating secured accounts...');
  const adminPassword = await bcrypt.hash('admin123', 10);
  const analystPassword = await bcrypt.hash('analyst123', 10);
  const viewerPassword = await bcrypt.hash('viewer123', 10);

  const admin = await prisma.user.create({
    data: { email: 'admin@finance.com', password: adminPassword, name: 'Admin User', role: 'ADMIN' }
  });
  
  const analyst = await prisma.user.create({
    data: { email: 'analyst@finance.com', password: analystPassword, name: 'Analyst User', role: 'ANALYST' }
  });
  
  const viewer = await prisma.user.create({
    data: { email: 'viewer@finance.com', password: viewerPassword, name: 'Viewer User', role: 'VIEWER' }
  });
  
  console.log(`✓ Default users successfully populated`);

  console.log('Injecting financial histories...');
  const recordsInput = generateRecords(admin.id);
  
  const createdRecords = await prisma.financialRecord.createMany({
    data: recordsInput,
  });

  console.log(`✓ ${createdRecords.count} financial records loaded seamlessly.`);
  console.log('Seed protocol successful!');
}

main()
  .catch((e) => {
    console.error('Seed Protocol Failure:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
