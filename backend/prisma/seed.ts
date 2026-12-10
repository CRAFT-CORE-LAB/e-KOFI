import { PrismaClient, UserRole, StudentStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminHash = await bcrypt.hash('Admin123!', 12);
  const cashierHash = await bcrypt.hash('Cashier123!', 12);
  const pinHash = await bcrypt.hash('2468', 12);

  await prisma.user.upsert({
    where: { email: 'admin@ekofi.local' },
    update: {},
    create: {
      email: 'admin@ekofi.local',
      passwordHash: adminHash,
      name: 'School Administrator',
      role: UserRole.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: 'cashier@ekofi.local' },
    update: {},
    create: {
      email: 'cashier@ekofi.local',
      passwordHash: cashierHash,
      name: 'Canteen Cashier',
      role: UserRole.CASHIER,
    },
  });

  await prisma.user.upsert({
    where: { email: 'owner@ekofi.local' },
    update: { role: UserRole.SUPERADMIN, name: 'e-KOFI Owner' },
    create: {
      email: 'owner@ekofi.local',
      passwordHash: await bcrypt.hash('Owner123!', 12),
      name: 'e-KOFI Owner',
      role: UserRole.SUPERADMIN,
    },
  });

  await prisma.platformFeeAccount.upsert({
    where: { id: '00000000-0000-4000-8000-0000000000fe' },
    update: {},
    create: { id: '00000000-0000-4000-8000-0000000000fe', balanceRwf: 0 },
  });

  await prisma.user.upsert({
    where: { email: 'parent-portal@ekofi.system' },
    update: { name: 'Parent portal' },
    create: {
      email: 'parent-portal@ekofi.system',
      passwordHash: await bcrypt.hash(`parent-portal-${Date.now()}`, 12),
      name: 'Parent portal',
      role: UserRole.ADMIN,
    },
  });

  const school = await prisma.school.upsert({
    where: { name: 'Kigali Green Hills School' },
    update: {},
    create: { name: 'Kigali Green Hills School' },
  });

  const p6a = await prisma.class.upsert({
    where: { schoolId_name: { schoolId: school.id, name: 'P6 A' } },
    update: {},
    create: { schoolId: school.id, name: 'P6 A' },
  });

  const s1b = await prisma.class.upsert({
    where: { schoolId_name: { schoolId: school.id, name: 'S1 B' } },
    update: {},
    create: { schoolId: school.id, name: 'S1 B' },
  });

  await prisma.student.upsert({
    where: { studentCode: 'STU-000001' },
    update: {},
    create: {
      studentCode: 'STU-000001',
      firstName: 'Aime',
      lastName: 'Uwase',
      schoolId: school.id,
      classId: p6a.id,
      status: StudentStatus.ACTIVE,
      pinHash,
      pinEnabled: true,
      wallet: { create: { balanceRwf: 0 } },
    },
  });

  await prisma.student.upsert({
    where: { studentCode: 'STU-000002' },
    update: {},
    create: {
      studentCode: 'STU-000002',
      firstName: 'Keza',
      lastName: 'Mugisha',
      schoolId: school.id,
      classId: p6a.id,
      status: StudentStatus.ACTIVE,
      wallet: { create: { balanceRwf: 0 } },
    },
  });

  await prisma.student.upsert({
    where: { studentCode: 'STU-000003' },
    update: {},
    create: {
      studentCode: 'STU-000003',
      firstName: 'Eric',
      lastName: 'Niyonsaba',
      schoolId: school.id,
      classId: s1b.id,
      status: StudentStatus.DEACTIVATED,
      wallet: { create: { balanceRwf: 0 } },
    },
  });

  await prisma.canteen.upsert({
    where: { schoolId_name: { schoolId: school.id, name: 'Main Canteen' } },
    update: {},
    create: {
      name: 'Main Canteen',
      schoolId: school.id,
      account: { create: { balanceRwf: 0 } },
    },
  });

  console.log('Seed complete.');
  console.log('Admin:   admin@ekofi.local / Admin123!');
  console.log('Cashier: cashier@ekofi.local / Cashier123!');
  console.log('Owner:   owner@ekofi.local / Owner123!');
  console.log('Demo student PIN for Aime Uwase: 2468');
  console.log('Register fingerprints in the mobile app for canteen payments.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
