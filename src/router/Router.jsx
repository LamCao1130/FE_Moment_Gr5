import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../pages/Login";
import About from "../pages/About.jsx";

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/", element: <App /> },
  { path: "/about", element: <About /> },
]);
