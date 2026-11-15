import {RouterProvider} from "react-router";
import PostContextProvider from './PostContextProvider'
import router from './components/Router'
import './App.css'

function App() {

  return (
    <>
      <PostContextProvider>
        <RouterProvider router={router} />
      </PostContextProvider>
    </>
  )
}

export default App
