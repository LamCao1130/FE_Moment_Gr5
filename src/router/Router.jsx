import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../pages/Login";
import About from "../pages/About.jsx";
import Overview from "../pages/Overview.jsx";
import TestFeeling from "../pages/TestFeeling.jsx";
import MenuComponent from "../components/Menu.jsx";
import Fail403 from "../components/Fail403.jsx";
import CustomerProtectRouter from "./CustomerProtectRouter.jsx";
import PrivateRouter from "./PrivateRouter.jsx";
import Diary from "../pages/Diary.jsx";
import Chat from "../pages/Chat.jsx";
import Confidant from "../pages/Confidant.jsx";
import TakeTest from "../pages/TakeTest.jsx";
import MyBookings from "../pages/MyBookings.jsx";
import ListenerProtectRouter from "./ListenerProtectRouter.jsx";
import { SignalRProvider } from "../context/SignalRContext.jsx";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <PrivateRouter>
        <Login />
      </PrivateRouter>
    ),
  },
  { path: "/", element: <App /> },
  { path: "/about", element: <About /> },
  {
    path: "/customer",
    element: (
      <SignalRProvider>
        <CustomerProtectRouter>
          <MenuComponent />
        </CustomerProtectRouter>
      </SignalRProvider>
    ),
    children: [
      { path: "", element: <Overview /> },
      { path: "testFeeling", element: <TestFeeling /> },
      { path: "takeTest", element: <TakeTest /> },
      { path: "diary", element: <Diary /> },
      { path: "chat", element: <Chat /> },
      { path: "confidant", element: <Confidant /> },
      { path: "bookings", element: <MyBookings /> },
    ],
  },
  {
    path: "/listener/bookings",
    element: (
      <ListenerProtectRouter>
        <MyBookings />
      </ListenerProtectRouter>
    ),
  },
  {
    path: "/fail403",
    element: <Fail403 />,
  },
]);
