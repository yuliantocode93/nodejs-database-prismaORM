import { prismaClient } from "../src/prisma-client";

describe("Prisma Client", () => {
  it("should can update many records", async () => {
    const suffix = Date.now().toString();
    const { count } = await prismaClient.customer.updateMany({
      data: {
        email: `Shani.${suffix}@jkt48.com`,
      },
      where: {
        name: "Shani Alveria",
      },
    });
    expect(count).toBe(1);
  });
});
