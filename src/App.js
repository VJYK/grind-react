// const heading = document.createElement('h1');
// heading.innerHTML ="Hello, World!";
// document.getElementById('root').appendChild(heading);
import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter,Outlet,RouterProvider } from "react-router-dom";
import About from "./components/About";
import Contant from "./components/Contact";
import RestaurentDetail from "./components/RestaurentDetail";


const AppLayout = () => {
  return (
    <>
      <Header/>
      <Outlet/>
    </>
  );
}

const appRoute = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children:[
      {
        path:'/',
        element:<Body/>,
        errorElement:<h1>404 Not Found</h1>
      },
      {
        path:'/about',
        element:<About/>,
        errorElement:<h1>404 Not Found</h1>
      },
      {
        path:'/contact',
        element:<Contant/>,
        errorElement:<h1>404 Not Found</h1>
      },
      {
        path:'/restaurant/:resId',
        element:<RestaurentDetail/>
      }
    ],
    errorElement:<h1>404 Not Found</h1>
  }
])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRoute}/>);
