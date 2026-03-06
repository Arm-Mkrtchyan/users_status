import {USERS_MESSAGE_TYPE} from "../constants/users.ts";

const socket = new WebSocket("wss://socketUrl.com");
import { userEvents } from "../events/userEvents.ts";

export const onUserOnline = () => {
  userEvents.notify({ type: USERS_MESSAGE_TYPE.USER_ONLINE });
};

export const onUserOffline = () => {
  userEvents.notify({ type: USERS_MESSAGE_TYPE.USER_OFFLINE });
};

export const onUserConnected = () => {
  userEvents.notify({ type: USERS_MESSAGE_TYPE.CONNECTED });
};

export const onUserDisconnected = () => {
  userEvents.notify({ type: USERS_MESSAGE_TYPE.DISCONNECTED });
};


socket.addEventListener("open", onUserConnected);

socket.addEventListener("close", onUserDisconnected);

socket.addEventListener("message", (event) => {
  const data = JSON.parse(event.data);

  if (data.type === USERS_MESSAGE_TYPE.USER_ONLINE) onUserOnline();
  if (data.type === USERS_MESSAGE_TYPE.USER_OFFLINE) onUserOffline();
});