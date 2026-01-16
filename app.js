// const heading = document.createElement('h1');
// heading.innerHTML ="Hello, World!";
// document.getElementById('root').appendChild(heading);

const head = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hello, World!"),
    React.createElement("h2", {}, "Hello, World! Fromreact"),
  ]),
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hello, World!"),
    React.createElement("h2", {}, "Hello, World! Fromreact"),
  ]),
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(head);
