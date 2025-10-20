import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin account for schwer.sim@gmail.com
  const adminEmail = 'schwer.sim@gmail.com';

  // Check if admin user already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log('✅ Admin user already exists');

    // Update role to admin if not already
    if (existingAdmin.role !== 'admin') {
      await prisma.user.update({
        where: { email: adminEmail },
        data: { role: 'admin', emailVerified: new Date(), manifestSignedAt: new Date() },
      });
      console.log('✅ Updated role to admin');
    }

    // Create verification request if it doesn't exist
    const existingRequest = await prisma.verificationRequest.findUnique({
      where: { userId: existingAdmin.id },
    });

    if (!existingRequest) {
      await prisma.verificationRequest.create({
        data: {
          userId: existingAdmin.id,
          artistName: 'HOC Admin',
          contentType: 'Administrator',
          topics: JSON.stringify([]),
          portfolioLinks: JSON.stringify([]),
          contentExamples: JSON.stringify([]),
          aiUsageDescription: 'N/A',
          aiTools: JSON.stringify([]),
          realName: 'Simon Schwer',
          verificationProof: null,
          status: 'APPROVED',
          badgeId: 'HOC-2024-ADMIN1',
        },
      });
      console.log('✅ Created verification request for admin');
    }
  } else {
    // Create new admin user
    const hashedPassword = await bcrypt.hash('AdminHOC2024!', 10);

    const adminUser = await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        emailVerified: new Date(),
        role: 'admin',
        manifestSignedAt: new Date(), // Admin automatically signs manifest
      },
    });

    // Create verification request for admin user (pre-approved)
    await prisma.verificationRequest.create({
      data: {
        userId: adminUser.id,
        artistName: 'HOC Admin',
        contentType: 'Administrator',
        topics: JSON.stringify([]),
        portfolioLinks: JSON.stringify([]),
        contentExamples: JSON.stringify([]),
        aiUsageDescription: 'N/A',
        aiTools: JSON.stringify([]),
        realName: 'Simon Schwer',
        verificationProof: null,
        status: 'APPROVED',
        badgeId: 'HOC-2024-ADMIN1',
      },
    });

    console.log('✅ Created admin user: schwer.sim@gmail.com');
    console.log('📧 Email: schwer.sim@gmail.com');
    console.log('🔑 Password: AdminHOC2024!');
    console.log('⚠️  Please change this password after first login!');
  }

  console.log('🌱 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
