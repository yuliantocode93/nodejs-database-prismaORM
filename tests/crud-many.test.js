import { prismaClient } from "../src/prisma-client";

describe("Prisma Client", () => {
  it("should can create many records", async () => {
    const suffix = Date.now().toString();
    const { count } = await prismaClient.customer.createMany({
      data: [
        {
          id: `anindya-${suffix}`,
          email: `anindya.${suffix}@jkt48.com`,
          phone: `0812${suffix}`,
          name: "Anindya Ramadhani",
        },
        {
          id: `aurhel-${suffix}`,
          email: `aurhel.${suffix}@jkt48.com`,
          phone: `0813${suffix}`,
          name: "Aurhel Alana",
        },
      ],
    });
    expect(count).toBe(2);
  });
});
