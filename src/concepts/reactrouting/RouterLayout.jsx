import React from 'react'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainPage from './components/MainPage'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PrivateRouting from './privaterouting/PrivateRouting'

const RouterLayout = () => {
    const routes=createBrowserRouter([
        {
            path:"/",
            element:<MainPage/>,
            children:[
                {
                    path:"/Home",
                    element:<Home/>
                },
                {
                    path:"/About",
                    element:<About/>
                },
                 {
                    path:"/Projects",
                    element:<Projects/>
                },
                 {
                    path:"/contact",
                    element:<Contact/>
                },
                {
                    path:"/Login",
                    element:<Login/>
                },{
                    path:"/Dashboard",
                    element:<PrivateRouting>
                        <Dashboard/>
                    </PrivateRouting>
                }
            ]
        }
       
    ])
  return <RouterProvider router={routes}/>
}

export default RouterLayout