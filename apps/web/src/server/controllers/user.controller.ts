import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import type { RouteHandlerContext } from "@/server/http";
import { getRandomTodo } from "../services/user.service";

export function getUsers(_req: NextRequest, _ctx: RouteHandlerContext) {
  return NextResponse.json({ todo: getRandomTodo() });
}
