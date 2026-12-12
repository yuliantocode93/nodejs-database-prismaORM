import { PrismaClient } from "@prisma/client";

describe("Prisma Client", () => {
  it("should count customers with name 'Shania Gracia'", async () => {
    const prisma = new PrismaClient();

    const total = await prisma.customer.count({
      where: {
        name: "Shania Gracia",
      },
    });

    expect(total).toBe(1); // Assuming you expect the count to be 1
  });
});
