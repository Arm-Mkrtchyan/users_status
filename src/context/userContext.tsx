import {createContext, ReactNode, useContext, useEffect, useMemo, useState} from "react";
import {userEvents} from "../events/userEvents.ts";
import {USERS_MESSAGE_TYPE} from "../constants/users.ts";

interface UserContextTypes {
  onlineUsers: number
  offlineUsers: number
  connectedUsers: number
}
const UsersContext = createContext<UserContextTypes | undefined>(undefined)

export const UserContextProvider = ({children}: {children: ReactNode}) => {
  const [onlineUsers, setOnlineUsers] = useState(0)
  const [offlineUsers, setOfflineUsers] = useState(0)
  const [connectedUsers, setConnectedUsers] = useState(0)


  useEffect(() => {
    return userEvents.subscribe((event) => {
      switch (event.type) {
        case USERS_MESSAGE_TYPE.USER_ONLINE:
          setOnlineUsers((prev) => prev + 1);
          break;

        case USERS_MESSAGE_TYPE.USER_OFFLINE:
          setOfflineUsers((prev) => prev + 1);
          break;

        case USERS_MESSAGE_TYPE.CONNECTED:
          setConnectedUsers((prev) => prev + 1);
          break;

        case USERS_MESSAGE_TYPE.DISCONNECTED:
          setConnectedUsers((prev) => prev - 1);
          break;
      }
    });
  }, []);

  const value = useMemo(() => ({
    onlineUsers,
    offlineUsers,
    connectedUsers
  }), [onlineUsers, offlineUsers, connectedUsers]);

  return (
    <UsersContext.Provider
      value={value}
    >
      {children}
    </UsersContext.Provider>
  )
}

export const useUsers = () => {
  const context = useContext(UsersContext)

  if (!context) {
    throw new Error("useUsers must be used inside UserContextProvider")
  }

  return context
}