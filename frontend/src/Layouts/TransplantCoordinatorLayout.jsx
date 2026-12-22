
import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout as logoutService } from "../features/authentication/services/authService";

const navigationItems = [
    {
        name: "Invitations",
        path: "/coordinator/invitations",
        icon: "✉",
    },
    {
        name: "User Management",
        path: "/coordinator/user-management",
        icon: "♙",
    },
];

const TransplantCoordinatorLayout = () => {

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const user = useSelector((state) => state.auth.user);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();


    // User information
    const fullName = user
        ? `${user.first_name} ${user.last_name}`.trim()
        : "Coordinator";

    const initials = user
        ? `${user.first_name?.charAt(0) || ""}${user.last_name?.charAt(0) || ""}`.toUpperCase()
        : "TC";

    const roleName = "Transplant Coordinator";


    // Current page name
    const currentPage = navigationItems.find(
        (item) => location.pathname.startsWith(item.path)
    )?.name || "Workspace";


    // Logout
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

        <div className="min-h-screen bg-[#F5F6FB]">

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (

                <div
                    className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />

            )}


            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-indigo-100 bg-white transition-transform duration-300 ${
                    sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                } lg:translate-x-0`}
            >

                {/* Brand */}
                <div className="flex h-16 items-center gap-3 border-b border-indigo-50 px-5">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-xl text-white shadow-sm">
                        ♡
                    </div>

                    <div>

                        <h1 className="text-lg font-bold tracking-tight text-slate-800">
                            OrganWeave
                        </h1>

                        <p className="text-[9px] font-semibold tracking-[0.16em] text-indigo-500">
                            COORDINATOR PORTAL
                        </p>

                    </div>

                </div>


                {/* Navigation */}
                <nav className="flex-1 px-3 py-7">

                    <p className="mb-4 px-3 text-[10px] font-bold tracking-[0.16em] text-slate-400">
                        WORKSPACE
                    </p>

                    <div className="space-y-2">

                        {navigationItems.map((item) => (

                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
                                        isActive
                                            ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200"
                                            : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                                    }`
                                }
                            >

                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-base transition-colors group-hover:bg-white/20">
                                    {item.icon}
                                </span>

                                <span className="font-medium">
                                    {item.name}
                                </span>

                            </NavLink>

                        ))}

                    </div>

                </nav>


                {/* Sidebar Footer */}
                <div className="border-t border-indigo-50 px-5 py-5">

                    <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 p-3">

                        <p className="text-xs font-semibold text-indigo-800">
                            OrganWeave
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                            Transplant Coordination Workspace
                        </p>

                    </div>

                </div>

            </aside>


            {/* Main Content */}
            <div className="flex min-h-screen flex-col lg:ml-64">


                {/* Header */}
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-indigo-100 bg-white/95 px-4 backdrop-blur-md sm:px-6">

                    {/* Left Header */}
                    <div className="flex items-center gap-3">

                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-lg p-2 text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700 lg:hidden"
                            aria-label="Open navigation menu"
                        >
                            ☰
                        </button>

                        <div className="text-xs text-slate-500">

                            Workspace

                            <span className="mx-2 text-slate-300">
                                ›
                            </span>

                            <span className="font-semibold text-slate-800">
                                {currentPage}
                            </span>

                        </div>

                    </div>


                    {/* Right Header */}
                    <div className="flex items-center gap-3">

                        <div className="hidden text-right sm:block">

                            <p className="text-xs font-semibold text-slate-800">
                                {fullName}
                            </p>

                            <p className="text-[10px] text-indigo-500">
                                {roleName}
                            </p>

                        </div>


                        {/* Profile Avatar */}
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-sm">
                            {initials}
                        </div>


                        {/* Logout */}
                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                            {isLoggingOut
                                ? "Logging out..."
                                : "Logout"}
                        </button>

                    </div>

                </header>


                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8">

                    <Outlet />

                </main>

            </div>

        </div>

    );

};

export default TransplantCoordinatorLayout;
