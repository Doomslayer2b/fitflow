import {PrismaClient} from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.exercise.createMany({
    data: [
        {name: 'Bench Press'},
        {name: "Squat"},
        {name: "Deadlift"},
        {name:"Lat Pulldown"},
        {name: "Overhead Press"},
        {name: "Barbell Row"},
    ],
  });
}
      
main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });