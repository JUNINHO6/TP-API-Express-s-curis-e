// Script de seed pour créer des données de test
// Usage: node prisma/seed.js (après avoir configuré Prisma)

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Créer un utilisateur admin
  const adminPassword = await bcrypt.hash('AdminPass123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@library.com' },
    update: {},
    create: {
      email: 'admin@library.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Créer un utilisateur normal
  const userPassword = await bcrypt.hash('UserPass123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'user@library.com' },
    update: {},
    create: {
      email: 'user@library.com',
      password: userPassword,
      role: 'USER',
    },
  });

  // Créer des auteurs
  const author1 = await prisma.author.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      firstName: 'Victor',
      lastName: 'Hugo',
      biography: 'French poet, novelist, and dramatist of the Romantic movement.',
      birthDate: new Date('1802-02-26'),
      nationality: 'French',
    },
  });

  const author2 = await prisma.author.upsert({
    where: { id: '00000000-0000-0000-0000-000000000002' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000002',
      firstName: 'Jules',
      lastName: 'Verne',
      biography: 'French novelist, poet, and playwright known for adventure novels.',
      birthDate: new Date('1828-02-08'),
      nationality: 'French',
    },
  });

  // Créer des livres
  const book1 = await prisma.book.upsert({
    where: { id: '00000000-0000-0000-0000-000000000010' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000010',
      title: 'Les Misérables',
      isbn: '9782070413046',
      description: 'A French historical novel by Victor Hugo, first published in 1862.',
      publishedAt: new Date('1862-04-03'),
      pages: 1463,
      language: 'fr',
      authorId: author1.id,
    },
  });

  const book2 = await prisma.book.upsert({
    where: { id: '00000000-0000-0000-0000-000000000011' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000011',
      title: 'Vingt mille lieues sous les mers',
      isbn: '9782253006329',
      description: 'A classic science fiction adventure novel by Jules Verne.',
      publishedAt: new Date('1870-03-20'),
      pages: 448,
      language: 'fr',
      authorId: author2.id,
    },
  });

  // Créer des critiques
  await prisma.review.upsert({
    where: {
      userId_bookId: {
        userId: user.id,
        bookId: book1.id,
      },
    },
    update: {},
    create: {
      rating: 5,
      comment: 'Un chef-d\'œuvre de la littérature française !',
      userId: user.id,
      bookId: book1.id,
    },
  });

  console.log('✅ Seeding completed!');
  console.log('📧 Admin: admin@library.com / AdminPass123');
  console.log('📧 User: user@library.com / UserPass123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


