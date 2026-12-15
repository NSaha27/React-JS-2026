import { RouterProvider } from "react-router-dom";
import { ProductContextProvider } from "./Contexts/ProductContext";
import { UserContextProvider } from "./Contexts/UserContext";

import './App.css';
import router from "./routes/router";

function App() {

  return (
    <>
      <ProductContextProvider>
        <UserContextProvider>
          <RouterProvider router={router} />
        </UserContextProvider>
      </ProductContextProvider>
    </>
  )
}

export default App;
