
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// Authentication Pages
import Login from "../features/authentication/pages/LoginPage";
import Dashboard from "../features/authentication/pages/Dashboard";
import ForgotPasswordPage from "../features/authentication/pages/ForgotPassword";
import ResetPasswordPage from "../features/authentication/pages/ResetPasswordPage";

// Route Protection
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

// Authentication Initializer
import AuthInitializer from "../features/authentication/components/AuthInitializer";

// Hospital Pages
import RegisterHospitalPage from "../features/hospital/pages/RegisterHospitalPage";

// Layout
import SystemAdminLayout from "../Layouts/SystemAdminLayout";

import HospitalManagement from "../features/hospital/pages/HospitalManagement";
import AdminOverview from "../features/hospital/pages/AdminOverView";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>

             

                <Route
                    path="/login"
                    element={
                        <PublicRoute>
                            <Login />
                        </PublicRoute>
                    }
                />

                <Route
                    path="/forgot-password"
                    element={
                        <PublicRoute>
                            <ForgotPasswordPage />
                        </PublicRoute>
                    }
                />

                <Route
                    path="/reset-password"
                    element={
                        <PublicRoute>
                            <ResetPasswordPage />
                        </PublicRoute>
                    }
                />


     

                <Route
                    path="/dash-board"
                    element={
                        <AuthInitializer>
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        </AuthInitializer>
                    }
                />


   

                <Route
                    path="/admin"
                    element={
                        <AuthInitializer>
                            <ProtectedRoute>
                                <SystemAdminLayout />
                            </ProtectedRoute>
                        </AuthInitializer>
                    }
                >

  
                    <Route
                        index
                        element={<Navigate to="overview" replace />}
                    />

                    <Route
                        path="overview"
                        element={<AdminOverview />}
                    />

                    {/* Hospital Management */}
                    <Route
                        path="hospitals"
                        element={<HospitalManagement />}
                    />

                    <Route
                        path="hospitals/register"
                        element={<RegisterHospitalPage />}
                    />

                </Route>



                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
