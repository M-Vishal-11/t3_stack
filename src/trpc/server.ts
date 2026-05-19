import "server-only";

import { createCallerFactory } from "~/server/api/trpc";
import { appRouter } from "~/server/api/root";
import { cache } from "react";
import { headers } from "next/headers";

const createContext = cache(async () => {
  const heads = new Headers(await headers());
  heads.set("x-trpc-source", "rsc");

  const { createTRPCContext } = await import("~/server/api/trpc");
  return createTRPCContext({
    headers: heads,
  });
});

const createCaller = createCallerFactory(appRouter);

export const trpc = createCaller(createContext);
