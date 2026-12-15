
import { useNavigate } from "react-router-dom";

const HospitalManagement = () => {
    const navigate = useNavigate();

    return (
        <div className="mx-auto max-w-7xl space-y-6">

            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <div className="mb-2 text-xs text-slate-500">
                        Workspace
                        <span className="mx-2">›</span>
                        <span className="font-medium text-teal-700">
                            Hospital Management
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold text-slate-800">
                        Hospital Management
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage registered hospitals across the OrganWeave network.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/admin/hospitals/register")}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
                >
                    <span className="text-lg">+</span>
                    Register Hospital
                </button>

            </div>

            {/* Hospital List Container */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                {/* List Header */}
                <div className="border-b border-slate-200 px-5 py-4">
                    <h2 className="text-base font-semibold text-slate-800">
                        Registered Hospitals
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                        View and manage hospitals registered in OrganWeave.
                    </p>
                </div>

                {/* Empty State */}
                <div className="flex min-h-[350px] flex-col items-center justify-center px-6 py-12 text-center">

                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 text-teal-700"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01M15 13v.01M15 16v.01M15 19v.01"
                            />
                        </svg>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-800">
                        No hospitals registered yet
                    </h3>

                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                        Get started by registering the first hospital in the
                        OrganWeave network. Once registered, hospital details
                        will appear here.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/admin/hospitals/register")}
                        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-teal-700 px-5 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
                    >
                        <span className="text-lg">+</span>
                        Register Your First Hospital
                    </button>

                </div>

            </div>

        </div>
    );
};

export default HospitalManagement;
