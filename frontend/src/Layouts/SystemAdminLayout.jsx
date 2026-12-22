
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout as logoutService } from "../features/authentication/services/authService";

const navigationItems = [
    { name: "Overview", path: "/admin/overview", icon: "◫" },
    { name: "Hospital Management", path: "/admin/hospitals", icon: "✚" },
    { name: "Invitations", path: "/admin/invitations", icon: "✉" },
    { name: "User Management", path: "/admin/user-management", icon: "♙" },
    { name: "Roles & Access", path: "/admin/roles", icon: "♢" },
    { name: "Audit Logs", path: "/admin/audit-logs", icon: "◷" },
];

const SystemAdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const fullName = user
        ? `${user.first_name} ${user.last_name}`.trim()
        : "Administrator";

    const initials = user
        ? `${user.first_name?.charAt(0) || ""}${user.last_name?.charAt(0) || ""}`.toUpperCase()
        : "SA";

    const roleName = user?.role_name
        ? user.role_name
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
        : "System Administrator";

    const handleLogout = async () => {
        if (isLoggingOut) return;

        setIsLoggingOut(true);

        try {
            await logoutService();
        } catch (error) {
            console.error(
                "Logout API error:",
                error.response?.data || error.message
            );
        } finally {
            dispatch({ type: "LOGOUT" });
            navigate("/login", { replace: true });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">

            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex h-16 items-center gap-3 border-b border-slate-100 px-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-sky-600 text-xl text-white">
                        ♡
                    </div>

                    <div>
                        <h1 className="text-lg font-bold text-slate-800">
                            OrganWeave
                        </h1>
                        <p className="text-[9px] font-semibold tracking-wider text-slate-500">
                            ADMIN PORTAL
                        </p>
                    </div>
                </div>

                <nav className="flex-1 px-3 py-6">
                    <p className="mb-4 px-3 text-[10px] font-semibold tracking-widest text-slate-400">
                        MATRIX NAVIGATION
                    </p>

                    <div className="space-y-1">
                        {navigationItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                                        isActive
                                            ? "bg-gradient-to-r from-teal-600 to-sky-700 text-white shadow-sm"
                                            : "text-slate-600 hover:bg-slate-100"
                                    }`
                                }
                            >
                                <span className="w-5 text-center text-base">
                                    {item.icon}
                                </span>
                                <span className="font-medium">
                                    {item.name}
                                </span>
                            </NavLink>
                        ))}
                    </div>
                </nav>

                <div className="border-t border-slate-100 px-5 py-4">
                    <p className="text-xs text-slate-400">
                        OrganWeave Administration
                    </p>
                </div>
            </aside>

            <div className="flex min-h-screen flex-col lg:ml-64">

                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                            aria-label="Open navigation menu"
                        >
                            ☰
                        </button>

                        <div className="text-xs text-slate-500">
                            Workspace <span className="mx-2">›</span>
                            <span className="font-semibold text-slate-800">
                                Overview
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">

                        <div className="hidden text-right sm:block">
                            <p className="text-xs font-semibold text-slate-800">
                                {fullName}
                            </p>
                            <p className="text-[10px] text-slate-400">
                                {roleName}
                            </p>
                        </div>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-700 text-sm font-semibold text-white">
                            {initials}
                        </div>

                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                            {isLoggingOut ? "Logging out..." : "Logout"}
                        </button>

                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default SystemAdminLayout;
