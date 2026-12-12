const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  for (const name of ['Study room A', 'Study room B', 'Meeting room', 'Quiet pod']) {
    await prisma.space.upsert({ where: { name }, update: {}, create: { name } });
  }
}
main().finally(() => prisma.$disconnect());
