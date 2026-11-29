import UserLayout from "./layouts/UserLayout";
import { RouterProvider } from "react-router/dom";
import router from './components/Router';
import './App.css';
import PostContextProvider from './PostContextProvider';

function App() {
  return (
    <>
      <PostContextProvider>
        <RouterProvider router={router} />
      </PostContextProvider>
    </>
  )
}

export default App;
