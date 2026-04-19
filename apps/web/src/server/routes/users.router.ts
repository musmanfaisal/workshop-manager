import { createRouter } from "@/server/http";
import * as userController from "@/server/controllers/user.controller";

const built = createRouter().get(userController.getUsers).build();
const GET = built.GET;
if (GET === undefined) throw new Error("users route: GET not registered");

export const usersHandlers = { GET };
