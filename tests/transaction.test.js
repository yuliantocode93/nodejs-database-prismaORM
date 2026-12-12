import { prismaClient } from "../src/prisma-client";

describe("Prisma Client", () => {
  it("should can execute sequential transaction", async () => {
    const suffix = Date.now().toString();
    const [freya, fiony, shani] = await prismaClient.$transaction([
      prismaClient.customer.create({
        data: {
          id: `freya-${suffix}`,
          email: `freya.${suffix}@jkt48.com`,
          name: "Freya Jayawardana",
          phone: `0812${suffix}`,
        },
      }),
      prismaClient.customer.create({
        data: {
          id: `fiony-${suffix}`,
          email: `fiony.${suffix}@jkt48.com`,
          name: "Fiony Alveria",
          phone: `0813${suffix}`,
        },
      }),
      prismaClient.customer.create({
        data: {
          id: `shani-${suffix}`,
          email: `shani.${suffix}@jkt48.com`,
          name: "Shani Alveria",
          phone: `0816${suffix}`,
        },
      }),
    ]);

    expect(freya.name).toBe("Freya Jayawardana");
    expect(fiony.name).toBe("Fiony Alveria");
    expect(shani.name).toBe("Shani Alveria");
  });

  // Interactive Transaction
  it("should can execute interactive transaction", async () => {
    const suffix = Date.now().toString();
    const [gita, gracia] = await prismaClient.$transaction(async (prisma) => {
      const gita = await prisma.customer.create({
        data: {
          id: `gita-${suffix}`,
          email: `gita.${suffix}@jkt48.com`,
          name: "Gita Sekar Andarini",
          phone: `0814${suffix}`,
        },
      });
      const gracia = await prisma.customer.create({
        data: {
          id: `gracia-${suffix}`,
          email: `gracia.${suffix}@jkt48.com`,
          name: "Shania Gracia",
          phone: `0815${suffix}`,
        },
      });

      return [gita, gracia];
    });

    expect(gita.name).toBe("Gita Sekar Andarini");
    expect(gracia.name).toBe("Shania Gracia");
  });
});
