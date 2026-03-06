import { createObserver } from "./index";
import {USERS_MESSAGE_TYPE} from "../constants/users.ts";

export const userEvents = createObserver<{
  type: typeof USERS_MESSAGE_TYPE[keyof typeof USERS_MESSAGE_TYPE];
}>();