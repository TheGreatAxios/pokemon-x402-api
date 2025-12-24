import { createDreamsRouterAuth } from "@daydreamsai/ai-sdk-provider";
import { privateKeyToAccount } from "viem/accounts";
import type { MiddlewareHandler } from "hono";

const NETWORK = process.env.NETWORK ?? "base-sepolia";
const PAYMENT_AMOUNT = process.env.PAYMENT_AMOUNT ?? "100000";
const PRIVATE_KEY = process.env.PRIVATE_KEY;

type User = { address?: string; balance?: string };

export function createX402Middleware(): MiddlewareHandler {
  if (!PRIVATE_KEY) {
    return async (c) => c.json({ error: "Payment system not configured" }, 500);
  }

  return async (c, next) => {
    try {
      const { user } = await createDreamsRouterAuth(
        privateKeyToAccount(PRIVATE_KEY as `0x${string}`),
        { payments: { amount: PAYMENT_AMOUNT, network: NETWORK } }
      );

      const hasPayment =
        c.req.header("Authorization") ||
        c.req.header("X-402-Payment") ||
        c.req.header("X-402-Token");

      if (!hasPayment) {
        return c.json(
          {
            error: "Payment required",
            x402: {
              cost: PAYMENT_AMOUNT,
              network: NETWORK,
              payee: (user as User).address ?? "",
              currency: "wei",
            },
          },
          402
        );
      }

      c.set("x402", { user, network: NETWORK, paymentAmount: PAYMENT_AMOUNT });
      await next();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      return c.json({ error: `Payment verification failed: ${message}` }, 402);
    }
  };
}
