import './App.css'
import {useUsers} from "./context/userContext.tsx";

function App() {
  const {onlineUsers, offlineUsers, connectedUsers} = useUsers()

  return (
    <>
      <h1>Here you can see Users states</h1>
      <div className="card">
        <h2>Online Users</h2>
       <p>
         {onlineUsers}
       </p>
      </div>
      <div className="card">
        <h2>Offline Users</h2>
       <p>
         {offlineUsers}
       </p>
      </div>
      <div className="card">
        <h2>Connected Users</h2>
       <p>
         {connectedUsers}
       </p>
      </div>
    </>
  )
}

export default App
