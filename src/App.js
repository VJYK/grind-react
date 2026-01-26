// const heading = document.createElement('h1');
// heading.innerHTML ="Hello, World!";
// document.getElementById('root').appendChild(heading);
import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";


const AppLayout = () => {
  return (
    <>
      <Header/>
      <Body/>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>);
