import { Home } from "../pages/HomePage";
import { Register } from "../pages/RegisterPage";
import { PublicRoutes } from "./PublicRoute";
import { PrivateRoutes } from "./PrivateRoute";
import { Navigate, Route, Routes } from "react-router-dom";
import { Login } from "../pages/LoginPage";

export const AppRouter = () => {
  return (
    <Routes>
      <Route element={<PublicRoutes />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<PrivateRoutes />}>
        <Route path="/home" element={<Home />} />
      </Route>

      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  );
};
