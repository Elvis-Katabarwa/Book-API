import prisma from "./prisma_client.js";
import { books } from "./data.js";

const main = async () => {
  try {
    const count = await prisma.book.createMany({
      data: books,
      skipDuplicates: true,
    });

    console.log(`${count} were successfully inserted in the database.`);
  } catch (err) {
    console.log("Failed to seed the database ", err.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

main();
