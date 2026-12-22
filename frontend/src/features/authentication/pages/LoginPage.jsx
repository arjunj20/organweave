
import { useState } from "react";
import { login as loginService } from "../services/authService";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!email.trim()) {
            newErrors.email = "Email address is required.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!password) {
            newErrors.password = "Password is required.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


const handleLogin = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validateForm()) return;

    setIsLoading(true);

    try {
        const response = await loginService({
            email: email.trim(),
            password,
        });

        dispatch({
            type: "LOGIN",
            payload: {
                access: response.tokens.access,
                user: response.user,
            },
        });

    
        const dashboardRoutes = {
            system_admin: "/admin/overview",
            transplant_coordinator: "/coordinator/dashboard",
            opo_coordinator: "/opo/dashboard",
            surgeon: "/surgeon/dashboard",
        };

        const destination = dashboardRoutes[response.user.role_name];

        if (destination) {
            navigate(destination, { replace: true });
        } else {
            setServerError("Your account does not have a valid dashboard.");
        }

    } catch (error) {
        const data = error.response?.data;

        if (data?.email?.length) {
            setErrors({ email: data.email[0] });
        } else if (data?.password?.length) {
            setErrors({ password: data.password[0] });
        } else {
            setServerError(
                data?.message ||
                data?.detail ||
                "Unable to sign in. Please check your credentials and try again."
            );
        }
    } finally {
        setIsLoading(false);
    }
};


    return (
        <div className="grid min-h-screen grid-cols-1 bg-gradient-to-br from-slate-50 via-sky-50 to-teal-50 text-slate-900 lg:grid-cols-2">

            {/* LEFT SECTION */}
            <section className="flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-8 lg:min-h-screen lg:px-12 xl:px-20">

                {/* Brand */}
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 text-2xl text-white shadow-lg shadow-teal-500/20 sm:h-11 sm:w-11">
                        ♡
                    </div>

                    <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                        Organ<span className="text-cyan-600">Weave</span>
                    </h2>
                </div>

                {/* Introduction */}
                <div className="my-10 max-w-xl sm:my-12 lg:my-10">

                    <div className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3 py-2 text-[9px] font-bold tracking-[0.15em] text-slate-500 shadow-sm sm:px-4 sm:text-[10px]">
                        <span className="h-2 w-2 rounded-full bg-teal-500" />
                        PEOPLE · HOSPITALS · REGIONS · TOGETHER
                    </div>

                    <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:mt-8 sm:text-5xl md:text-6xl xl:text-7xl">
                        More Lives
                        <span className="block text-cyan-600">
                            Connected.
                        </span>
                    </h1>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
                        OrganWeave connects hospitals and transplant
                        authorities through transparent workflows and
                        coordinated organ exchange processes.
                    </p>

                    {/* Features */}
                    <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:mt-14 lg:grid-cols-1 lg:gap-7">

                        <div className="flex items-center gap-3 sm:items-start lg:items-center lg:gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-lg text-teal-600 sm:h-11 sm:w-11 sm:rounded-2xl">
                                ⌘
                            </div>

                            <div>
                                <h3 className="text-xs font-bold text-slate-800 sm:text-sm">
                                    Connected Institutions
                                </h3>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Collaborate across hospitals and regions.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 sm:items-start lg:items-center lg:gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-lg text-cyan-600 sm:h-11 sm:w-11 sm:rounded-2xl">
                                ◇
                            </div>

                            <div>
                                <h3 className="text-xs font-bold text-slate-800 sm:text-sm">
                                    Smarter Matching
                                </h3>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Algorithm-assisted paired exchange workflows.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 sm:items-start lg:items-center lg:gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-lg text-teal-600 sm:h-11 sm:w-11 sm:rounded-2xl">
                                ✓
                            </div>

                            <div>
                                <h3 className="text-xs font-bold text-slate-800 sm:text-sm">
                                    Transparent Operations
                                </h3>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Structured processes and accountable actions.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <p className="hidden text-xs text-slate-500 sm:block">
                    A safer, fairer tomorrow — through collaboration,
                    technology and trust.
                </p>

            </section>

            {/* RIGHT SECTION */}
            <section className="flex items-center justify-center px-4 pb-10 sm:px-8 sm:py-12 lg:min-h-screen lg:px-10 lg:py-8">

                <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white/90 p-6 shadow-[0_20px_70px_rgba(30,80,100,0.10)] backdrop-blur-xl sm:rounded-3xl sm:p-9 lg:p-10">

                    {/* Login Brand */}
                    <div className="text-center">

                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 text-3xl text-white shadow-lg shadow-cyan-500/20 sm:h-14 sm:w-14 sm:rounded-2xl">
                            ♡
                        </div>

                        <h2 className="mt-3 text-xl font-bold tracking-tight sm:mt-4 sm:text-2xl">
                            Organ<span className="text-cyan-600">Weave</span>
                        </h2>

                        <p className="mt-2 text-[9px] font-semibold tracking-[0.15em] text-slate-400 sm:text-[10px] sm:tracking-[0.2em]">
                            SECURE ACCESS FOR AUTHORIZED USERS
                        </p>
                    </div>

                    {/* Heading */}
                    <div className="mb-6 mt-8 sm:mb-7 sm:mt-10">
                        <h3 className="text-lg font-bold text-slate-800 sm:text-xl">
                            Welcome back
                        </h3>

                        <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                            Sign in to access your workspace.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} noValidate>

                        {/* Email */}
                        <div className="mb-5 sm:mb-6">
                            <label
                                htmlFor="email"
                                className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm"
                            >
                                Email address
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                autoComplete="username"
                                disabled={isLoading}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        email: "",
                                    }));
                                    setServerError("");
                                }}
                                className={`h-11 w-full rounded-xl border bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 disabled:opacity-60 sm:h-12 ${
                                    errors.email
                                        ? "border-red-400"
                                        : "border-slate-200"
                                }`}
                            />

                            {errors.email && (
                                <p className="mt-2 text-xs text-red-600" role="alert">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="mb-5">
                            <label
                                htmlFor="password"
                                className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    autoComplete="current-password"
                                    disabled={isLoading}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setErrors((prev) => ({
                                            ...prev,
                                            password: "",
                                        }));
                                        setServerError("");
                                    }}
                                    className={`h-11 w-full rounded-xl border bg-white px-4 pr-16 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 disabled:opacity-60 sm:h-12 ${
                                        errors.password
                                            ? "border-red-400"
                                            : "border-slate-200"
                                    }`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-cyan-700 hover:text-cyan-900"
                                    aria-label={
                                        showPassword ? "Hide password" : "Show password"
                                    }
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-2 text-xs text-red-600" role="alert">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Forgot Password */}
                        <div className="mb-6 flex justify-end">
                            <Link
                                to="/forgot-password"
                                className="text-xs font-semibold text-cyan-700 transition hover:text-cyan-900 hover:underline sm:text-sm"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* Server Error */}
                        {serverError && (
                            <div
                                role="alert"
                                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700 sm:text-sm"
                            >
                                {serverError}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-13"
                        >
                            {isLoading ? "Signing in..." : "Sign in"}
                            {!isLoading && <span className="text-lg">→</span>}
                        </button>

                    </form>

                    {/* Security Note */}
                    <div className="mt-7 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 sm:mt-8 sm:pt-6">
                        <span className="text-base text-teal-600">✓</span>

                        <p className="text-center text-[10px] leading-5 text-slate-400 sm:text-xs">
                            Your access is protected through secure authentication.
                        </p>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default LoginPage;
