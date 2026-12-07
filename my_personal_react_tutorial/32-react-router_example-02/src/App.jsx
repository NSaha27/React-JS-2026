import { RouterProvider } from "react-router-dom";
import { UserContextProvider } from "./Contexts/UserContext";

import './App.css';
import router from "./routes/router";

function App() {

  return (
    <>
      <UserContextProvider>
        <RouterProvider router={router} />
      </UserContextProvider>
    </>
  )
}

export default App;
