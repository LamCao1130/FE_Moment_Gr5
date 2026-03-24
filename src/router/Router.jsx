import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../pages/Login";
import About from "../pages/About.jsx";
import Overview from "../pages/Overview.jsx";
import MenuComponent from "../components/Menu.jsx";
import Fail403 from "../components/Fail403.jsx";
import CustomerProtectRouter from "./CustomerProtectRouter.jsx";
import PrivateRouter from "./PrivateRouter.jsx";
import Diary from "../pages/Diary.jsx";
import Chat from "../pages/Chat.jsx";
import Confidant from "../pages/Confidant.jsx";
import { SignalRProvider } from "../context/SignalRContext.jsx";
import QuestionComponent from "../pages/QuestionComponent.jsx";
import QuestionTest from "../pages/QuestionTest.jsx";
import AdminDashboard from "../pages/Admin.jsx";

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
      { path: "question", element: <QuestionTest /> },
      { path: "questionV2", element: <QuestionComponent /> },
      { path: "", element: <Overview /> },
      { path: "diary", element: <Diary /> },
      { path: "chat", element: <Chat /> },
      { path: "confidant", element: <Confidant /> },
    ],
  },
  {
    path: "/admin",
    element: (
          <AdminDashboard />
    ),
  },
  {
    path: "/fail403",
    element: <Fail403 />,
  },
]);
