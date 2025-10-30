import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Seed users
    const user1 = await prisma.user.create({
        data: {
            name: 'John Doe',
            email: 'john@example.com',
            password: 'hashed_password', // Use a proper hashing method in production
        },
    });

    const user2 = await prisma.user.create({
        data: {
            name: 'Jane Smith',
            email: 'jane@example.com',
            password: 'hashed_password', // Use a proper hashing method in production
        },
    });

    // Seed transfers
    await prisma.transfer.createMany({
        data: [
            {
                title: 'Airport Transfer',
                description: 'Convenient transfer from the airport to your hotel.',
                price: 30,
                userId: user1.id,
            },
            {
                title: 'City Tour',
                description: 'Explore the beautiful city of Khiva with a guided tour.',
                price: 50,
                userId: user2.id,
            },
        ],
    });
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });