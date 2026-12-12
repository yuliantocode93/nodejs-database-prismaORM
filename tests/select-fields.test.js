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
    const suffix = Date.now().toString();
    const id = `muthe${suffix}`;
    const customer = await prisma.customer.create({
      data: {
        id,
        email: `muthe.${suffix}@jkt48.com`,
        phone: `0812${suffix}`,
        name: "Mutiara Anggraini",
      },
      select: {
        id: true,
        name: true,
      },
    });

    expect(customer.id).toBe(id);
    expect(customer.name).toBe("Mutiara Anggraini");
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
