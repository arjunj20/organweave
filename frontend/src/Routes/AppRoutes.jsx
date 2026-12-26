
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// Authentication Pages
import Login from "../features/authentication/pages/LoginPage";
import Dashboard from "../features/authentication/pages/Dashboard";
import ForgotPasswordPage from "../features/authentication/pages/ForgotPassword";
import ResetPasswordPage from "../features/authentication/pages/ResetPasswordPage";

// Route Protection
import ProtectedRoute from "./ProtectedRoute";
import RoleProtectedRoute from "./RoleProtectedRoute";
import PublicRoute from "./PublicRoute";

// Authentication Initializer
import AuthInitializer from "../features/authentication/components/AuthInitializer";

// Hospital Pages
import RegisterHospitalPage from "../features/hospital/pages/RegisterHospitalPage";
import HospitalManagement from "../features/hospital/pages/HospitalManagement";
import AdminOverview from "../features/hospital/pages/AdminOverView";

// Layout
import SystemAdminLayout from "../Layouts/SystemAdminLayout";

// Identity Pages
import InvitationRegistrationPage from "../features/identity/pages/InvitationRegistrationPage";
import HospitalDetailsPage from "../features/hospital/pages/HospitalDetailsPage";
import InvitationManagement from "../features/invitation/pages/InvitationManagement";
import UserManagement from "../features/user-management/pages/UserManagement";
import TransplantCoordinatorLayout from "../Layouts/TransplantCoordinatorLayout";
import CoordinatorDashboard from "../features/transplant-coordinator/pages/CoordinatorDashboard";
import CoordinatorInvitationManagement from "../features/invitation/pages/CoordinatorInvitationManagement";
import CoordinatorUserManagement from "../features/transplant-coordinator/pages/CoordinatorUserManagement";
import EditHospitalPage from "../features/hospital/pages/EditHospitalPage";


const AppRoutes = () => {

    return (
        <BrowserRouter>

            <Routes>

                {/* ================= PUBLIC ROUTES ================= */}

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
                    path="/accept-invitation"
                    element={<InvitationRegistrationPage />}
                />


                {/* ================= AUTHENTICATED ROUTES ================= */}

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


                {/* ================= SYSTEM ADMIN ROUTES ================= */}

                <Route
                    path="/admin"
                    element={
                        <AuthInitializer>
                            <ProtectedRoute>
                                <RoleProtectedRoute
                                    allowedRoles={["system_admin"]}
                                >
                                    <SystemAdminLayout />
                                </RoleProtectedRoute>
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

                    <Route
                        path="hospitals"
                        element={<HospitalManagement />}
                    />

                    <Route
                        path="hospitals/register"
                        element={<RegisterHospitalPage />}
                    />
                    <Route
                    path="/admin/hospitals/:hospitalId/edit"
                    element={<EditHospitalPage />} />

                    <Route
                        path="hospitals/:hospitalId"
                        element={<HospitalDetailsPage />}
                    />

                    <Route
                        path="invitations"
                        element={<InvitationManagement />}
                    />

                    <Route
                        path="user-management"
                        element={<UserManagement />}
                    />

                </Route>


                {/* ================= TRANSPLANT COORDINATOR ROUTES ================= */}

                <Route
                    path="/coordinator"
                    element={
                        <AuthInitializer>
                            <ProtectedRoute>
                                <RoleProtectedRoute
                                    allowedRoles={["transplant_coordinator"]}
                                >
                                    <TransplantCoordinatorLayout />
                                </RoleProtectedRoute>
                            </ProtectedRoute>
                        </AuthInitializer>
                    }
                >

                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    <Route
                        path="dashboard"
                        element={<CoordinatorDashboard />}
                    />

                    <Route
                        path="user-management"
                        element={<CoordinatorUserManagement />}
                    />
                    <Route
                        path="invitations"
                        element={<CoordinatorInvitationManagement />}
                    />

                </Route>


                {/* ================= DEFAULT ROUTES ================= */}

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
