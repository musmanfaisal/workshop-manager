import type { NextRequest } from "next/server";

export type RouteHandlerContext<P extends Record<string, string | string[]> = Record<string, never>> = {
  params: Promise<P>;
};

export type ApiHandler<P extends Record<string, string | string[]> = Record<string, never>> = (
  req: NextRequest,
  ctx: RouteHandlerContext<P>
) => Response | Promise<Response>;

export type ApiMiddleware<P extends Record<string, string | string[]> = Record<string, never>> = (
  req: NextRequest,
  ctx: RouteHandlerContext<P>,
  next: () => Promise<Response>
) => Promise<Response>;
