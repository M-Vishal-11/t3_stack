import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { postRouter } from "~/server/api/routers/post";
import { z } from "zod";

export const appRouter = createTRPCRouter({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => {
      return { greeting: `Hello ${input.text}` };
    }),
  post: postRouter,
});

export type AppRouter = typeof appRouter;
