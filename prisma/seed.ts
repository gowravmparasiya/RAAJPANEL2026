import { PrismaClient } from '../src/generated/prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' })
const prisma = new PrismaClient({ adapter })

async function main() {
  const posts = [
    {
      category: "GUIDES",
      time: "5 MIN",
      title: "A Buyer's Guide to Panel Thickness and Sizing",
      desc: "From 18mm plywood to 19mm blockboard — how to match panel thickness to application for...",
      img: "/blog-1.jpg",
      author: "RaajPanel Editorial",
      date: "3 Aug 2026"
    },
    {
      category: "MATERIALS",
      time: "5 MIN",
      title: "Termite and Borer Resistance: Fact vs Marketing",
      desc: "What actually protects an engineered panel from pests — and how to read a specification sheet s...",
      img: "/blog-2.jpg",
      author: "RaajPanel Editorial",
      date: "3 Aug 2026"
    },
    {
      category: "ARCHITECTURE",
      time: "6 MIN",
      title: "Designing Luxury Villas with Engineered Wood",
      desc: "How leading interior architects are using calibrated panels to achieve seamless surfaces,...",
      img: "/blog-3.jpg",
      author: "RaajPanel Editorial",
      date: "3 Aug 2026"
    }
  ];

  for (const post of posts) {
    await prisma.blogPost.create({
      data: post,
    });
  }
  
  console.log("Seeding finished.");
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
