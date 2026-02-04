// const heading = document.createElement('h1');
// heading.innerHTML ="Hello, World!";
// document.getElementById('root').appendChild(heading);
import React, { lazy,Suspense } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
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
const Instamart = lazy(() => import("./components/Instamart"));
const Body = lazy(() => import("./components/Body"));
const appRoute = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children:[
      {
        path:'/',
        element:<Suspense fallback={<h1>Loading....</h1>}><Body/></Suspense>,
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
        path:'/instamart',
        element:<Suspense fallback={<h1>Loading...</h1>}><Instamart/></Suspense>
      },
      {
        path:'/restaurent/:resId',
        element:<RestaurentDetail/>
      }
    ],
    errorElement:<h1>404 Not Found</h1>
  }
])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRoute}/>);
