
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
    verifyInvitation,
    registerInvitedUser,
} from "../services/IdentityServices";


const FeatureCard = ({ icon, title, description }) => (
    <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/75 p-4 shadow-sm backdrop-blur-sm">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-2xl">
            {icon}
        </div>

        <div>
            <h3 className="text-sm font-semibold text-slate-800">
                {title}
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
                {description}
            </p>
        </div>
    </div>
);


const Brand = () => (
    <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-blue-600 text-xl text-white shadow-md">
            ♡
        </div>

        <span className="text-xl font-bold tracking-tight text-slate-800">
            Organ<span className="text-teal-600">Weave</span>
        </span>
    </div>
);


const InvitationRegistrationPage = () => {
    const navigate = useNavigate();

    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    const [invitation, setInvitation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        phone: "",
        password: "",
        confirm_password: "",
    });


    // Verify Invitation
    useEffect(() => {
        const checkInvitation = async () => {
            if (!token) {
                setError("Invitation token is missing.");
                setLoading(false);
                return;
            }

            try {
                const response = await verifyInvitation(token);

                if (response.valid) {
                    setInvitation(response.invitation);
                } else {
                    setError(
                        response.message || "Invalid invitation."
                    );
                }

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "This invitation is invalid, expired, or already used."
                );

            } finally {
                setLoading(false);
            }
        };

        checkInvitation();
    }, [token]);


    // Handle Input Changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };


    // Handle Registration
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (formData.password !== formData.confirm_password) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setSubmitting(true);

            await registerInvitedUser({
                token,
                first_name: formData.first_name,
                last_name: formData.last_name,
                phone: formData.phone,
                password: formData.password,
                confirm_password: formData.confirm_password,
            });

            setSuccess(true);

        } catch (err) {
            const data = err.response?.data;

            setError(
                data?.error ||
                data?.message ||
                "Registration failed. Please try again."
            );

        } finally {
            setSubmitting(false);
        }
    };


    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-50";

    const roleLabel = invitation?.role_name
        ?.replaceAll("_", " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());


    return (
        <div className="min-h-screen bg-[#f1f8fb]">

            {/* Header */}
            <header className="border-b border-slate-200/70 bg-white/80">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

                    <Brand />

                    <div className="hidden items-center gap-7 text-xs font-medium text-slate-500 sm:flex">
                        <span>About</span>
                        <span>Help & Support</span>
                        <span>Privacy</span>
                    </div>

                </div>
            </header>


            {/* Main Content */}
            <main className="mx-auto grid min-h-[calc(100vh-130px)] max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-2 lg:px-10">

                {/* Left Introduction */}
                <section className="mx-auto w-full max-w-xl">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-teal-700">
                        <span className="h-2 w-2 rounded-full bg-teal-500" />
                        Clinical Security · Authorized Access
                    </div>


                    <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                        You're Invited to

                        <span className="block bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                            OrganWeave.
                        </span>
                    </h1>


                    <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">
                        Join your authorized team and collaborate through
                        secure organ donation and transplant coordination
                        workflows.
                    </p>


                    {/* Feature Cards */}
                    <div className="mt-9 space-y-4">

                        <FeatureCard
                            icon="♧"
                            title="Secure Team Access"
                            description="Secure access for authorized team members."
                        />

                        <FeatureCard
                            icon="⌂"
                            title="Hospital Collaboration"
                            description="Direct coordination between transplant centers and clinical teams."
                        />

                        <FeatureCard
                            icon="◇"
                            title="Protected Information"
                            description="Access to information is controlled by assigned permissions."
                        />

                    </div>


                    {/* Decorative Illustration */}
                    <div className="mt-12 hidden items-center justify-center sm:flex">
                        <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-teal-200 bg-teal-50/80">

                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-blue-500 text-4xl text-white shadow-lg">
                                ♡
                            </div>

                            <div className="absolute -bottom-3 h-4 w-48 rounded-full bg-gradient-to-r from-teal-200 to-blue-200 blur-sm" />

                        </div>
                    </div>

                </section>


                {/* Right Registration Card */}
                <section className="mx-auto w-full max-w-xl">

                    <div className="rounded-[28px] border border-white bg-white p-6 shadow-[0_20px_60px_rgba(30,64,100,0.09)] sm:p-9 lg:p-10">


                        {/* Card Heading */}
                        <div className="mb-7 text-center">

                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-blue-600 text-3xl text-white shadow-md">
                                ♡
                            </div>


                            <h2 className="text-2xl font-bold text-slate-900">
                                {loading
                                    ? "Checking Your Invitation"
                                    : success
                                        ? "Registration Complete"
                                        : invitation
                                            ? "Complete Your Registration"
                                            : "Invitation Unavailable"}
                            </h2>


                            <p className="mt-2 text-sm text-slate-500">
                                {loading
                                    ? "Please wait while we verify your invitation."
                                    : success
                                        ? "Your OrganWeave account has been created successfully."
                                        : invitation
                                            ? "Your invitation has been verified. Create your account."
                                            : "We could not verify this invitation."}
                            </p>

                        </div>


                        {/* Loading */}
                        {loading && (
                            <div className="flex flex-col items-center py-16">

                                <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />

                                <p className="mt-4 text-sm text-slate-500">
                                    Verifying invitation...
                                </p>

                            </div>
                        )}


                        {/* Invalid Invitation */}
                        {!loading && !invitation && !success && (
                            <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">

                                <div className="text-3xl">!</div>

                                <h3 className="mt-3 font-semibold text-slate-800">
                                    Invitation unavailable
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-red-600">
                                    {error}
                                </p>

                                <p className="mt-4 text-xs text-slate-500">
                                    Please contact the person who invited you
                                    for assistance.
                                </p>

                            </div>
                        )}


                        {/* Registration Success */}
                        {!loading && success && (
                            <div className="py-8 text-center">

                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-3xl text-teal-600">
                                    ✓
                                </div>


                                <h3 className="mt-5 text-lg font-bold text-slate-800">
                                    Welcome to OrganWeave!
                                </h3>


                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Your account has been created successfully.
                                    You can now sign in using your registered
                                    email and password.
                                </p>


                                {/* Go to Login Button */}
                                <button
                                    type="button"
                                    onClick={() => navigate("/login")}
                                    className="mt-7 w-full rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-105"
                                >
                                    Go to Login →
                                </button>

                            </div>
                        )}


                        {/* Registration Form */}
                        {!loading && invitation && !success && (
                            <>

                                {/* Invitation Information */}
                                <div className="mb-7 rounded-2xl border border-slate-100 bg-slate-50/80 p-5">

                                    <div className="flex items-center justify-between border-b border-slate-200 pb-4">

                                        <div>
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                                Invited Email
                                            </p>

                                            <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                                                {invitation.email}
                                            </p>
                                        </div>

                                        <span className="rounded-full bg-teal-100 px-3 py-1 text-[10px] font-semibold text-teal-700">
                                            ✓ Verified
                                        </span>

                                    </div>


                                    <div className="border-b border-slate-200 py-4">

                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                            Assigned Role
                                        </p>

                                        <span className="mt-2 inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                            {roleLabel}
                                        </span>

                                    </div>


                                    {invitation.hospital_name && (
                                        <div className="pt-4">

                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                                Hospital / Organization
                                            </p>

                                            <p className="mt-1 text-sm font-semibold text-slate-800">
                                                {invitation.hospital_name}
                                            </p>

                                        </div>
                                    )}

                                </div>


                                {/* Error Message */}
                                {error && (
                                    <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                        {error}
                                    </div>
                                )}


                                {/* Registration Form */}
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-5"
                                >

                                    {/* First Name and Last Name */}
                                    <div className="grid gap-4 sm:grid-cols-2">

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                                First Name
                                            </label>

                                            <input
                                                name="first_name"
                                                value={formData.first_name}
                                                onChange={handleChange}
                                                className={inputClass}
                                                placeholder="Enter first name"
                                                required
                                                maxLength={100}
                                            />
                                        </div>


                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                                Last Name
                                            </label>

                                            <input
                                                name="last_name"
                                                value={formData.last_name}
                                                onChange={handleChange}
                                                className={inputClass}
                                                placeholder="Enter last name"
                                                required
                                                maxLength={100}
                                            />
                                        </div>

                                    </div>


                                    {/* Phone Number */}
                                    <div>

                                        <label className="mb-2 block text-sm font-medium text-slate-700">
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className={inputClass}
                                            placeholder="Enter phone number"
                                            required
                                            maxLength={20}
                                        />

                                    </div>


                                    {/* Password and Confirm Password */}
                                    <div className="grid gap-4 sm:grid-cols-2">

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                                Password
                                            </label>

                                            <input
                                                type="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                className={inputClass}
                                                placeholder="Create password"
                                                required
                                                minLength={8}
                                            />
                                        </div>


                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                                Confirm Password
                                            </label>

                                            <input
                                                type="password"
                                                name="confirm_password"
                                                value={formData.confirm_password}
                                                onChange={handleChange}
                                                className={inputClass}
                                                placeholder="Confirm password"
                                                required
                                                minLength={8}
                                            />
                                        </div>

                                    </div>


                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {submitting
                                            ? "Creating Account..."
                                            : "Complete Registration →"}
                                    </button>


                                    <p className="text-center text-[11px] leading-5 text-slate-400">
                                        🔒 This invitation is intended only for
                                        the invited recipient.
                                    </p>

                                </form>

                            </>
                        )}

                    </div>

                </section>

            </main>


            {/* Footer */}
            <footer className="border-t border-slate-200/70 py-5 text-center">

                <p className="text-xs text-slate-400">
                    © {new Date().getFullYear()} OrganWeave. All rights reserved.
                </p>

            </footer>

        </div>
    );
};


export default InvitationRegistrationPage;
