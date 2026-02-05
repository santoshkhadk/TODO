import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Todos from "./Todos";

function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("token"));
  const [showLogin, setShowLogin] = useState(true);

  if (auth) return <Todos setAuth={setAuth} />;

  return showLogin ? (
    <Login setAuth={setAuth} setShowLogin={setShowLogin} />
  ) : (
    <Register setShowLogin={setShowLogin} />
  );
}

export default App;