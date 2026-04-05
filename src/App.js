import { Routes, Route, Link, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import React, { Suspense } from "react";

const Products = React.lazy(() => import("./pages/Products"));
const Users = React.lazy(() => import("./pages/Users"));

let routes = [
  { path: "/products", element: <Products /> },
  { path: "/users", element: <Users /> },
];

function App() {
  return (
    <div>
      <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/users">Users</NavLink>
      </nav>
      <Suspense fallback={<>Loading....</>}>
        <Routes>
          <Route path="/" element={<Home />} />
          {routes.map((route) => {
            return (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            );
          })}
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
