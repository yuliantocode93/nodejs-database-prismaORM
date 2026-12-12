const { PrismaClient } = require("@prisma/client");
const prismaClient = new PrismaClient();

describe("Prisma Client", () => {
  afterAll(async () => {
    await prismaClient.$disconnect();
  });

  it("should be able to perform aggregate function", async () => {
    const result = await prismaClient.product.aggregate({
      _min: {
        price: true,
        stock: true,
      },
      _max: {
        price: true,
        stock: true,
      },
      _avg: {
        price: true,
        stock: true,
      },
    });

    console.log(result);
  });
});
