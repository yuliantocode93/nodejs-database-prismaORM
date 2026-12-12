import { PrismaClient } from "@prisma/client";

describe("Prisma Client", function () {
  let prisma;

  beforeAll(() => {
    prisma = new PrismaClient();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("should can create one to one with relation", async () => {
    const suffix = Date.now().toString();

    const customerWithWallet = await prisma.customer.create({
      data: {
        id: `freya-${suffix}`,
        name: "Freya Jayawardana",
        email: `freya.${suffix}@jkt48.com`,
        phone: `0812${suffix}`,
        wallet: {
          create: {
            id: `freya-${suffix}`,
            balance: 25000000,
          },
        },
      },
      include: {
        wallet: true,
      },
    });

    console.info(customerWithWallet);
  });
});
