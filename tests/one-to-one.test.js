import { prismaClient } from "../src/prisma-client.js";

describe("Prisma Client", function () {
  it("should create a one-to-one relation", async () => {
    const wallet = await prismaClient.wallet.create({
      data: {
        id: "fiony-1797000897720",
        customer_id: "fiony-1797000897720",
        balance: 10000000,
      },
      include: {
        customer: true,
      },
    });

    console.info(wallet);
  });
});
