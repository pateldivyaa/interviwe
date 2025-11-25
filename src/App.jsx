import React, { useState } from "react";
import UserList from "./pages/UserList";
import UserDetail from "./pages/UserDetail";

function App() {
  const [view, setView] = useState("list");
  const [selectedUserId, setSelectedUserId] = useState(null);

  return (
    <div>
      {view === "list" ? (
        <UserList onSelectUser={(id) => {
          setSelectedUserId(id);
          setView("detail");
        }} />
      ) : (
        <UserDetail
          userId={selectedUserId}
          onBack={() => setView("list")}
        />
      )}
    </div>
  );
}

export default App;