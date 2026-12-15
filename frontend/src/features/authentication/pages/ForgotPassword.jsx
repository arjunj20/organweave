
import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../services/authService";

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setIsLoading(true);

        try {
            const response = await forgotPassword(email);
            setMessage(response.message);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.email?.[0] ||
                "Unable to process your request. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    const features = [
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.8" className="h-5 w-5">
                    <rect x="3" y="11" width="13" height="10" rx="2" />
                    <path d="M7 11V7a4 4 0 0 1 8 0" />
                    <path d="m14 16 2 2 5-5" />
                </svg>
            ),
            title: "Secure Recovery",
            description:
                "Password reset instructions are sent to your registered institutional email."
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.8" className="h-5 w-5">
                    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                    <path d="m9 12 2 2 4-4" />
                </svg>
            ),
            title: "Protected Access",
            description:
                "Your account remains protected throughout the recovery process."
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.8" className="h-5 w-5">
                    <path d="M13 2 3 14h8l-1 8 11-13h-8l0-7Z" />
                </svg>
            ),
            title: "Simple Steps",
            description:
                "Use the secure link in your inbox to establish a new password."
        }
    ];

    return (
        <div className="min-h-screen bg-[#F6FAFC] text-[#10243A]">

            {/* Header */}
            <header className="mx-auto flex w-full max-w-[1440px]
                items-center justify-between px-5 py-5 sm:px-8 lg:px-12">

                <Link to="/login" className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center
                        rounded-xl border-2 border-[#23B9CF] text-[#16A8C1]">
                        <svg viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="1.8"
                            className="h-6 w-6">
                            <path d="M12 21s-8-5.2-8-12a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.8-8 12-8 12Z" />
                            <path d="m8 9 8 8" />
                        </svg>
                    </div>

                    <span className="text-xl font-bold tracking-tight sm:text-2xl">
                        Organ<span className="text-[#159EB9]">Weave</span>
                    </span>
                </Link>

                <nav className="hidden items-center gap-8 text-sm font-medium
                    text-slate-600 md:flex">
                    <a href="#about" className="transition hover:text-[#159EB9]">
                        About
                    </a>
                    <a href="#support" className="transition hover:text-[#159EB9]">
                        Help & Support
                    </a>
                    <a href="#privacy" className="transition hover:text-[#159EB9]">
                        Privacy
                    </a>
                </nav>
            </header>

            {/* Main Content */}
            <main className="mx-auto grid min-h-[calc(100vh-80px)]
                w-full max-w-[1440px] grid-cols-1 items-center gap-12
                px-5 pb-12 pt-8 sm:px-8 lg:grid-cols-2 lg:gap-16
                lg:px-12 lg:py-12">

                {/* Left Introduction */}
                <section id="about" className="mx-auto w-full max-w-xl">

                    <h1 className="text-4xl font-bold leading-tight
                        tracking-tight sm:text-5xl lg:text-6xl">
                        Let's Get You
                        <span className="block text-[#159EB9]">
                            Back In.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-7
                        text-slate-600 sm:text-lg sm:leading-8">
                        Recover access to your secure OrganWeave account.
                        Authorized clinical and administrative users can
                        initiate a secure password reset through their
                        registered institutional email.
                    </p>

                    {/* Recovery Features */}
                    <div className="mt-9 space-y-6">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-4">

                                <div className="flex h-11 w-11 shrink-0
                                    items-center justify-center rounded-xl
                                    bg-[#E6F8FA] text-[#159EB9]">
                                    {feature.icon}
                                </div>

                                <div>
                                    <h3 className="font-semibold text-[#10243A]">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-1 text-sm leading-6
                                        text-slate-500">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Decorative Illustration */}
                    <div className="relative mt-12 hidden h-32 w-full
                        max-w-sm items-end justify-center sm:flex">

                        <div className="absolute bottom-0 h-10 w-72
                            rounded-full border border-[#7DE3E8]
                            bg-[#E8FAFC] shadow-[0_0_35px_rgba(34,211,238,0.15)]" />

                        <div className="absolute bottom-2 h-6 w-64
                            rounded-full border border-[#44D4DE]
                            bg-gradient-to-r from-[#C7F4F5] via-[#62DCE4] to-[#C7F4F5]" />

                        <div className="relative mb-12 flex items-center gap-3">
                            <div className="h-16 w-12 rounded-[45%_35%_40%_45%]
                                border border-[#9CE5EF] bg-[#BDECF4]
                                shadow-[0_0_25px_rgba(34,211,238,0.25)]" />

                            <div className="h-16 w-12 rounded-[35%_45%_45%_40%]
                                border border-[#9CE5EF] bg-[#BDECF4]
                                shadow-[0_0_25px_rgba(34,211,238,0.25)]" />
                        </div>
                    </div>
                </section>

                {/* Forgot Password Card */}
                <section className="flex w-full justify-center lg:justify-end">

                    <div className="w-full max-w-[480px] rounded-3xl
                        border border-white bg-white p-6
                        shadow-[0_15px_60px_rgba(15,50,70,0.07)]
                        sm:p-10 lg:p-11">

                        {/* Card Icon */}
                        <div className="mx-auto flex h-16 w-16 items-center
                            justify-center rounded-2xl bg-[#E4F9FA]
                            text-[#159EB9]">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="1.8"
                                className="h-8 w-8">
                                <path d="M12 21s-8-5.2-8-12a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.8-8 12-8 12Z" />
                            </svg>
                        </div>

                        <div className="mt-5 text-center">
                            <h2 className="text-2xl font-bold tracking-tight
                                text-[#10243A] sm:text-3xl">
                                Forgot Password?
                            </h2>

                            <p className="mx-auto mt-3 max-w-sm text-sm
                                leading-6 text-slate-500">
                                Enter your registered email address to receive
                                instructions to reset your password.
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="mt-8">

                            <label htmlFor="email" className="mb-2 block
                                text-xs font-bold tracking-wide text-slate-700">
                                EMAIL ADDRESS
                            </label>

                            <div className="relative">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.8"
                                    className="absolute left-4 top-1/2 h-5 w-5
                                    -translate-y-1/2 text-slate-400">
                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                    <path d="m3 7 9 6 9-6" />
                                </svg>

                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setMessage("");
                                        setError("");
                                    }}
                                    placeholder="name@hospital.org"
                                    autoComplete="email"
                                    required
                                    className="h-14 w-full rounded-xl border
                                        border-slate-200 bg-white pl-12 pr-4
                                        text-sm text-[#10243A] outline-none
                                        transition placeholder:text-slate-400
                                        focus:border-[#23B9CF]
                                        focus:ring-4 focus:ring-[#23B9CF]/10"
                                />
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div role="alert" className="mt-3 rounded-lg
                                    border border-red-100 bg-red-50 px-4 py-3
                                    text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            {/* Success Message */}
                            {message && (
                                <div role="status" className="mt-3 rounded-lg
                                    border border-emerald-100 bg-emerald-50
                                    px-4 py-3 text-sm leading-6 text-emerald-700">
                                    {message}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="mt-5 flex h-14 w-full items-center
                                    justify-center gap-2 rounded-xl
                                    bg-gradient-to-r from-[#20B7D0] to-[#49C9D4]
                                    px-5 text-sm font-semibold text-white
                                    shadow-lg shadow-cyan-100 transition
                                    hover:brightness-105 active:scale-[0.99]
                                    disabled:cursor-not-allowed
                                    disabled:opacity-60"
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="h-5 w-5 animate-spin"
                                            viewBox="0 0 24 24" fill="none">
                                            <circle cx="12" cy="12" r="9"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                                className="opacity-30" />
                                            <path d="M21 12a9 9 0 0 0-9-9"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                                strokeLinecap="round" />
                                        </svg>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Reset Instructions
                                        <svg viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className="h-5 w-5">
                                            <path d="M5 12h14m-6-6 6 6-6 6" />
                                        </svg>
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Back to Login */}
                        <div className="mt-7 border-t border-slate-100 pt-6">
                            <Link
                                to="/login"
                                className="flex items-center justify-center
                                    gap-2 text-sm font-semibold
                                    text-slate-700 transition
                                    hover:text-[#159EB9]"
                            >
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="2"
                                    className="h-5 w-5">
                                    <path d="m12 19-7-7 7-7" />
                                    <path d="M5 12h14" />
                                </svg>
                                Back to Sign In
                            </Link>
                        </div>

                        {/* Security Note */}
                        <div className="mt-8 flex items-start gap-3">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="1.8"
                                className="mt-0.5 h-5 w-5 shrink-0
                                    text-[#20AFC2]">
                                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                                <path d="m9 12 2 2 4-4" />
                            </svg>

                            <p className="text-xs leading-5 text-slate-400">
                                Your account is protected. For security
                                reasons, reset requests should not reveal
                                whether an email address is registered.
                                Reset links expire after 15 minutes.
                            </p>
                        </div>

                    </div>
                </section>

            </main>
        </div>
    );
};

export default ForgotPasswordPage;
