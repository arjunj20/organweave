
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { resetPassword } from "../services/authService";

const ResetPasswordPage = () => {
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccessful, setIsSuccessful] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!token) {
            setError("This password reset link is invalid or missing.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (newPassword.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await resetPassword({
                token,
                new_password: newPassword,
                confirm_password: confirmPassword,
            });

            setMessage(
                response.message || "Your password has been reset successfully."
            );

            setNewPassword("");
            setConfirmPassword("");
            setIsSuccessful(true);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.token?.[0] ||
                err.response?.data?.new_password?.[0] ||
                err.response?.data?.confirm_password?.[0] ||
                err.response?.data?.detail ||
                "Unable to reset password. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    const inputClass =
        "h-13 w-full rounded-xl border border-slate-200 bg-white px-4 pr-12 text-sm text-[#10243A] outline-none transition placeholder:text-slate-400 focus:border-[#23B9CF] focus:ring-4 focus:ring-[#23B9CF]/10";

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

                <span className="hidden text-sm font-medium text-slate-500 sm:block">
                    Secure Account Recovery
                </span>
            </header>

            {/* Main */}
            <main className="mx-auto grid min-h-[calc(100vh-80px)]
                w-full max-w-[1440px] grid-cols-1 items-center gap-12
                px-5 pb-12 pt-8 sm:px-8 lg:grid-cols-2 lg:gap-16
                lg:px-12 lg:py-12">

                {/* Left Introduction */}
                <section className="mx-auto w-full max-w-xl">

                    <p className="mb-4 text-sm font-semibold uppercase
                        tracking-[0.18em] text-[#159EB9]">
                        Account Security
                    </p>

                    <h1 className="text-4xl font-bold leading-tight
                        tracking-tight sm:text-5xl lg:text-6xl">
                        Create Your
                        <span className="block text-[#159EB9]">
                            New Password.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-7
                        text-slate-600 sm:text-lg sm:leading-8">
                        You're almost there. Choose a strong new password
                        to securely regain access to your OrganWeave account.
                    </p>

                    <div className="mt-9 space-y-6">

                        <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0
                                items-center justify-center rounded-xl
                                bg-[#E6F8FA] text-[#159EB9]">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.8"
                                    className="h-5 w-5">
                                    <rect x="4" y="10" width="16" height="11" rx="2" />
                                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                                </svg>
                            </div>

                            <div>
                                <h3 className="font-semibold">Strong Password</h3>
                                <p className="mt-1 text-sm leading-6 text-slate-500">
                                    Use a password that is difficult for others to guess.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0
                                items-center justify-center rounded-xl
                                bg-[#E6F8FA] text-[#159EB9]">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.8"
                                    className="h-5 w-5">
                                    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                                    <path d="m9 12 2 2 4-4" />
                                </svg>
                            </div>

                            <div>
                                <h3 className="font-semibold">Secure Recovery</h3>
                                <p className="mt-1 text-sm leading-6 text-slate-500">
                                    Your password is updated through a verified reset link.
                                </p>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Reset Password Card */}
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
                                <rect x="4" y="10" width="16" height="11" rx="2" />
                                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                                <path d="M12 14v3" />
                            </svg>
                        </div>

                        <div className="mt-5 text-center">
                            <h2 className="text-2xl font-bold tracking-tight
                                text-[#10243A] sm:text-3xl">
                                {isSuccessful ? "Password Updated" : "Reset Password"}
                            </h2>

                            <p className="mx-auto mt-3 max-w-sm text-sm
                                leading-6 text-slate-500">
                                {isSuccessful
                                    ? "Your password has been changed successfully. You can now sign in with your new password."
                                    : "Create a new password for your OrganWeave account."}
                            </p>
                        </div>

                        {/* Success State */}
                        {isSuccessful ? (
                            <div className="mt-8">

                                <div role="status" className="rounded-xl
                                    border border-emerald-100 bg-emerald-50
                                    p-4 text-center text-sm leading-6
                                    text-emerald-700">
                                    {message}
                                </div>

                                <Link
                                    to="/login"
                                    className="mt-6 flex h-14 w-full items-center
                                        justify-center rounded-xl bg-gradient-to-r
                                        from-[#20B7D0] to-[#49C9D4] px-5
                                        text-sm font-semibold text-white
                                        shadow-lg shadow-cyan-100 transition
                                        hover:brightness-105"
                                >
                                    Continue to Sign In
                                </Link>

                            </div>
                        ) : (

                            /* Password Form */
                            <form onSubmit={handleSubmit} className="mt-8">

                                {/* New Password */}
                                <div>
                                    <label htmlFor="newPassword"
                                        className="mb-2 block text-xs
                                        font-bold tracking-wide text-slate-700">
                                        NEW PASSWORD
                                    </label>

                                    <div className="relative">
                                        <input
                                            id="newPassword"
                                            type={showNewPassword ? "text" : "password"}
                                            value={newPassword}
                                            onChange={(e) => {
                                                setNewPassword(e.target.value);
                                                setError("");
                                            }}
                                            placeholder="Enter new password"
                                            autoComplete="new-password"
                                            
                                            
                                            className={inputClass}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                            aria-label={showNewPassword ? "Hide password" : "Show password"}
                                            className="absolute right-4 top-1/2
                                                -translate-y-1/2 text-slate-400
                                                hover:text-[#159EB9]"
                                        >
                                            {showNewPassword ? (
                                                <svg viewBox="0 0 24 24" fill="none"
                                                    stroke="currentColor" strokeWidth="1.8"
                                                    className="h-5 w-5">
                                                    <path d="M3 3l18 18" />
                                                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                                    <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9 7 9 7a16 16 0 0 1-3.1 3.8" />
                                                    <path d="M6.2 6.2C4.1 7.6 3 12 3 12s4 7 9 7c1 0 2-.3 2.9-.7" />
                                                </svg>
                                            ) : (
                                                <svg viewBox="0 0 24 24" fill="none"
                                                    stroke="currentColor" strokeWidth="1.8"
                                                    className="h-5 w-5">
                                                    <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" />
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="mt-5">
                                    <label htmlFor="confirmPassword"
                                        className="mb-2 block text-xs
                                        font-bold tracking-wide text-slate-700">
                                        CONFIRM PASSWORD
                                    </label>

                                    <div className="relative">
                                        <input
                                            id="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={confirmPassword}
                                            onChange={(e) => {
                                                setConfirmPassword(e.target.value);
                                                setError("");
                                            }}
                                            placeholder="Confirm new password"
                                            autoComplete="new-password"
                                            
                                            className={inputClass}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                            className="absolute right-4 top-1/2
                                                -translate-y-1/2 text-slate-400
                                                hover:text-[#159EB9]"
                                        >
                                            {showConfirmPassword ? (
                                                <svg viewBox="0 0 24 24" fill="none"
                                                    stroke="currentColor" strokeWidth="1.8"
                                                    className="h-5 w-5">
                                                    <path d="M3 3l18 18" />
                                                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                                    <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9 7 9 7a16 16 0 0 1-3.1 3.8" />
                                                    <path d="M6.2 6.2C4.1 7.6 3 12 3 12s4 7 9 7c1 0 2-.3 2.9-.7" />
                                                </svg>
                                            ) : (
                                                <svg viewBox="0 0 24 24" fill="none"
                                                    stroke="currentColor" strokeWidth="1.8"
                                                    className="h-5 w-5">
                                                    <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" />
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Password Hint */}
                                <p className="mt-3 text-xs text-slate-400">
                                    Use at least 8 characters for your new password.
                                </p>

                                {/* Error */}
                                {error && (
                                    <div role="alert" className="mt-4 rounded-lg
                                        border border-red-100 bg-red-50 px-4 py-3
                                        text-sm text-red-600">
                                        {error}
                                    </div>
                                )}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={isLoading || !token}
                                    className="mt-6 flex h-14 w-full items-center
                                        justify-center gap-2 rounded-xl
                                        bg-gradient-to-r from-[#20B7D0] to-[#49C9D4]
                                        px-5 text-sm font-semibold text-white
                                        shadow-lg shadow-cyan-100 transition
                                        hover:brightness-105 active:scale-[0.99]
                                        disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {isLoading ? "Updating Password..." : "Reset Password"}

                                    {!isLoading && (
                                        <svg viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" strokeWidth="2"
                                            className="h-5 w-5">
                                            <path d="M5 12h14m-6-6 6 6-6 6" />
                                        </svg>
                                    )}
                                </button>

                                {!token && (
                                    <p role="alert" className="mt-3 text-center
                                        text-sm text-red-600">
                                        This reset link is invalid or missing.
                                    </p>
                                )}

                            </form>
                        )}

                        {/* Back to Login */}
                        {!isSuccessful && (
                            <div className="mt-7 border-t border-slate-100 pt-6">
                                <Link
                                    to="/login"
                                    className="flex items-center justify-center
                                        gap-2 text-sm font-semibold text-slate-700
                                        transition hover:text-[#159EB9]"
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
                        )}

                    </div>
                </section>

            </main>
        </div>
    );
};

export default ResetPasswordPage;
