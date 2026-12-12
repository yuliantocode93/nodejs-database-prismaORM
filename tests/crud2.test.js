import { prismaClient } from "../src/prisma-client";

describe("Prisma Client", () => {
  it("should be able to create customer", async () => {
    const suffix = Date.now().toString();
    const customer = await prismaClient.customer.create({
      data: {
        id: `Gracia${suffix}`,
        email: `gracia.${suffix}@jkt48.com`,
        name: "Shani Gracia",
        phone: `0822${suffix}`,
      },
    });

    expect(customer.id).toBe(`Gracia${suffix}`);
    expect(customer.email).toBe(`gracia.${suffix}@jkt48.com`);
    expect(customer.name).toBe("Shani Gracia");
    expect(customer.phone).toBe(`0822${suffix}`);
  });
});
