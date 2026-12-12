import { PrismaClient } from "@prisma/client";

describe("Prisma Client", () => {
  let prisma;

  beforeAll(() => {
    prisma = new PrismaClient();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("should can create and select fields", async () => {
    const id = `christy`;
    const customer = await prisma.customer.update({
      where: { id },
      data: {
        email: "christy@gmail.com",
        phone: "08539499991",
        name: "Christy JKT48",
      },
      select: {
        id: true,
        name: true,
      },
    });

    expect(customer.id).toBe(id);
    expect(customer.name).toBe("Christy JKT48");
    expect(customer.email).toBeUndefined();
    expect(customer.phone).toBeUndefined();
  });

  it("should be able to select fields", async () => {
    const customers = await prisma.customer.findMany({
      select: {
        id: true,
        name: true,
      },
    });

    for (let customer of customers) {
      expect(customer.id).toBeDefined();
      expect(customer.name).toBeDefined();
      expect(customer.email).toBeUndefined();
      expect(customer.phone).toBeUndefined();
    }
  });
});
