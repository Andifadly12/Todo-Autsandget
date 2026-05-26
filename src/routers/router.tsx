import { createBrowserRouter } from "react-router";
import Login from "../pages/auth/login";
import ProtectedRoute from "../pages/auth/protectRoute/ProtectRoute";
import Dashboard from "../pages/dasboard";

const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
      },
    ],
  },
  {
    path: "/login",
    Component: Login,
  },
]);

export default router;
