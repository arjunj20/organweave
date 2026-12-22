
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getHospitals,
    updateHospitalStatus,
} from "../services/HospitalServices";

const HospitalManagement = () => {
    const navigate = useNavigate();

    const [hospitals, setHospitals] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [updatingHospitalId, setUpdatingHospitalId] = useState(null);


    const fetchHospitals = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getHospitals();

            const hospitalList = Array.isArray(data)
                ? data
                : data.results || [];

            setHospitals(hospitalList);
        } catch (err) {
            console.error("Failed to fetch hospitals:", err);

            setError(
                err.response?.data?.error ||
                "Unable to load hospitals. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHospitals();
    }, []);

    // Search hospitals
    const filteredHospitals = hospitals.filter((hospital) => {
        const searchValue = search.toLowerCase();

        return (
            hospital.official_name?.toLowerCase().includes(searchValue) ||
            hospital.hospital_code?.toLowerCase().includes(searchValue) ||
            hospital.registration_id?.toLowerCase().includes(searchValue)
        );
    });

    // Format date
    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // Status badge
    const getStatusStyle = (status) => {
        return status === "ACTIVE"
            ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
            : "bg-slate-100 text-slate-600 ring-slate-500/20";
    };

    // Activate / Deactivate hospital
    const handleStatusChange = async (hospital) => {
        const isActive = hospital.status === "ACTIVE";

        const newStatus = isActive ? "INACTIVE" : "ACTIVE";

        const action = isActive ? "deactivate" : "activate";

        const confirmed = window.confirm(
            `Are you sure you want to ${action} ${hospital.official_name}?`
        );

        if (!confirmed) return;

        try {
            setUpdatingHospitalId(hospital.id);
            setError("");
            setSuccess("");

            await updateHospitalStatus(hospital.id, newStatus);

            // Update the hospital status in the table
            setHospitals((previousHospitals) =>
                previousHospitals.map((item) =>
                    item.id === hospital.id
                        ? { ...item, status: newStatus }
                        : item
                )
            );

            setSuccess(
                `${hospital.official_name} has been ${action}d successfully.`
            );

        } catch (err) {
            console.error("Hospital status update failed:", err);

            setError(
                err.response?.data?.error ||
                err.response?.data?.detail ||
                `Unable to ${action} hospital. Please try again.`
            );
        } finally {
            setUpdatingHospitalId(null);
        }
    };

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

            {/* Success Message */}
            {success && (
                <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    <span>{success}</span>

                    <button
                        type="button"
                        onClick={() => setSuccess("")}
                        className="font-semibold"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Error Message */}
            {error && !loading && (
                <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <span>{error}</span>

                    <button
                        type="button"
                        onClick={() => setError("")}
                        className="font-semibold"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Hospital List Container */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                {/* List Header */}
                <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h2 className="text-base font-semibold text-slate-800">
                            Registered Hospitals
                        </h2>

                        <p className="mt-1 text-xs text-slate-500">
                            View and manage hospitals registered in OrganWeave.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">

                        <div className="relative">
                            <svg
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <circle cx="11" cy="11" r="7" />
                                <path
                                    strokeLinecap="round"
                                    d="m16 16 4 4"
                                />
                            </svg>

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search hospitals..."
                                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100 sm:w-64"
                            />
                        </div>

                        <button
                            type="button"
                            onClick={fetchHospitals}
                            disabled={loading || updatingHospitalId !== null}
                            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                        >
                            Refresh
                        </button>

                    </div>
                </div>

                {/* Hospital Count */}
                {!loading && !error && (
                    <div className="border-b border-slate-100 px-5 py-3">
                        <p className="text-xs text-slate-500">
                            Showing{" "}
                            <span className="font-semibold text-slate-700">
                                {filteredHospitals.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold text-slate-700">
                                {hospitals.length}
                            </span>{" "}
                            hospitals
                        </p>
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className="flex min-h-[300px] items-center justify-center">
                        <div className="text-center">
                            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-teal-100 border-t-teal-700" />

                            <p className="mt-4 text-sm text-slate-500">
                                Loading hospitals...
                            </p>
                        </div>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && hospitals.length === 0 && (
                    <div className="flex min-h-[350px] flex-col items-center justify-center px-6 py-12 text-center">

                        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
                            <svg
                                className="h-8 w-8 text-teal-700"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.5}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"
                                />
                            </svg>
                        </div>

                        <h3 className="text-lg font-semibold text-slate-800">
                            No hospitals registered yet
                        </h3>

                        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                            Get started by registering the first hospital in
                            the OrganWeave network.
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/admin/hospitals/register")}
                            className="mt-6 rounded-lg border border-teal-700 px-5 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
                        >
                            + Register Your First Hospital
                        </button>

                    </div>
                )}

                {/* No Search Results */}
                {!loading &&
                    !error &&
                    hospitals.length > 0 &&
                    filteredHospitals.length === 0 && (
                        <div className="flex min-h-[220px] flex-col items-center justify-center px-6 text-center">
                            <h3 className="font-semibold text-slate-700">
                                No matching hospitals
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Try searching with another hospital name or code.
                            </p>
                        </div>
                    )}

                {/* Hospital Table */}
                {!loading &&
                    !error &&
                    filteredHospitals.length > 0 && (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1100px] text-left">

                                <thead className="bg-slate-50">
                                    <tr className="border-b border-slate-200">

                                        <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Hospital
                                        </th>

                                        <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Hospital Code
                                        </th>

                                        <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Registration ID
                                        </th>

                                        <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Registered On
                                        </th>

                                        <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Status
                                        </th>

                                        <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 text-right">
                                            Actions
                                        </th>

                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">

                                    {filteredHospitals.map((hospital) => {
                                        const isActive = hospital.status === "ACTIVE";
                                        const isUpdating =
                                            updatingHospitalId === hospital.id;

                                        return (
                                            <tr
                                                key={hospital.id}
                                                className="transition hover:bg-slate-50"
                                            >

                                                <td className="px-5 py-4">
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {hospital.official_name}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className="font-mono text-sm text-slate-600">
                                                        {hospital.hospital_code}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-sm text-slate-600">
                                                    {hospital.registration_id}
                                                </td>

                                                <td className="px-5 py-4 text-sm text-slate-600">
                                                    {formatDate(hospital.created_at)}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusStyle(hospital.status)}`}
                                                    >
                                                        <span
                                                            className={`mr-2 h-1.5 w-1.5 rounded-full ${
                                                                isActive
                                                                    ? "bg-emerald-600"
                                                                    : "bg-slate-500"
                                                            }`}
                                                        />

                                                        {isActive ? "Active" : "Inactive"}
                                                    </span>
                                                </td>

                                                {/* Actions */}
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center justify-end gap-2">

                                                        {/* View */}
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/hospitals/${hospital.id}`
                                                                )
                                                            }
                                                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-teal-600 hover:bg-teal-50 hover:text-teal-700"
                                                        >
                                                            <svg
                                                                className="h-4 w-4"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                                strokeWidth={1.8}
                                                            >
                                                                <path
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"
                                                                />
                                                                <circle cx="12" cy="12" r="3" />
                                                            </svg>
                                                            View
                                                        </button>

                                                        {/* Edit */}
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/hospitals/${hospital.id}/edit`
                                                                )
                                                            }
                                                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700"
                                                        >
                                                            <svg
                                                                className="h-4 w-4"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                                strokeWidth={1.8}
                                                            >
                                                                <path
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    d="m16 4 4 4M4 20l4-.8L19.5 7.7a2.1 2.1 0 0 0-3-3L5 16.2 4 20Z"
                                                                />
                                                            </svg>
                                                            Edit
                                                        </button>

                                                        {/* Activate / Deactivate */}
                                                        <button
                                                            type="button"
                                                            disabled={isUpdating}
                                                            onClick={() =>
                                                                handleStatusChange(hospital)
                                                            }
                                                            className={`inline-flex min-w-[115px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                                                isActive
                                                                    ? "border-red-200 text-red-600 hover:bg-red-50"
                                                                    : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                                                            }`}
                                                        >
                                                            {isUpdating ? (
                                                                <>
                                                                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                                                    Updating...
                                                                </>
                                                            ) : isActive ? (
                                                                <>
                                                                    <svg
                                                                        className="h-4 w-4"
                                                                        fill="none"
                                                                        viewBox="0 0 24 24"
                                                                        stroke="currentColor"
                                                                        strokeWidth={1.8}
                                                                    >
                                                                        <path
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            d="M18 6 6 18M6 6l12 12"
                                                                        />
                                                                    </svg>
                                                                    Deactivate
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <svg
                                                                        className="h-4 w-4"
                                                                        fill="none"
                                                                        viewBox="0 0 24 24"
                                                                        stroke="currentColor"
                                                                        strokeWidth={1.8}
                                                                    >
                                                                        <path
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            d="m5 12 4 4L19 6"
                                                                        />
                                                                    </svg>
                                                                    Activate
                                                                </>
                                                            )}
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>
                                        );
                                    })}

                                </tbody>
                            </table>
                        </div>
                    )}

            </div>
        </div>
    );
};

export default HospitalManagement;
