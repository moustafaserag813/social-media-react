
import { createBrowserRouter , RouterProvider } from "react-router-dom"
import {HeroUIProvider} from "@heroui/react"
import './App.css'
import AuthLayout from "./layouts/AuthLayout"


import MainLayout from "./layouts/MainLayout"
import Feed from "./pages/Feed"
import Profile from './pages/Profile';
import NotFound from "./pages/NotFound"

import Setting from "./pages/Setting"
import Notifications from "./pages/Notifications"
import LogIn from "./pages/LogIn"
import Register from "./pages/Register"
import ProtectedRoute from "./ProtectedRoutes/ProtectedRoute"
import ProtectedAuthRouted from "./ProtectedRoutes/ProtectedAuthRouted"
import AuthContextProvider from "./contexts/AuthContextProvider"
import PostDetails from "./pages/PostDetails"
// import ProtectedAuthRouted from "./ProtectedRoutes/ProtectedAuthRouted"




const router =createBrowserRouter([
  {path: "/" , element: <AuthLayout></AuthLayout> , children:[
    {path:"login" , element:<ProtectedAuthRouted><LogIn></LogIn></ProtectedAuthRouted>},
    {path:"register" , element:<ProtectedAuthRouted><Register></Register></ProtectedAuthRouted>}
  ]},
  {
    path:'',element:<MainLayout></MainLayout>, children:[
      {index : true, element:<ProtectedRoute><Feed></Feed></ProtectedRoute>},
      {path:'profile', element:<ProtectedRoute><Profile></Profile></ProtectedRoute>},
      {path: 'setting' ,element:<ProtectedRoute><Setting></Setting></ProtectedRoute> },
      {path: 'posts/:postId' ,element:<ProtectedRoute><PostDetails></PostDetails></ProtectedRoute> },
      {path: 'notifications' ,element:<ProtectedRoute><Notifications></Notifications></ProtectedRoute> },
      {path:'*', element:<NotFound></NotFound>},
    
    ]
  }

])

export default function App() {



  return (


<AuthContextProvider>
    <HeroUIProvider>
      <RouterProvider  router={router}></RouterProvider>
    </HeroUIProvider>
    </AuthContextProvider>
  )
}
    
