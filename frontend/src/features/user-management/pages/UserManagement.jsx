
import { useEffect, useState } from "react";

import {
    getCoordinators,
    getCoordinatorDetails,
    updateCoordinatorStatus,
} from "../services/CoordinatorServices";

function UserManagement() {

    const [coordinators, setCoordinators] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [selectedCoordinator, setSelectedCoordinator] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [confirmCoordinator, setConfirmCoordinator] = useState(null);
    const [statusLoading, setStatusLoading] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const pageSize = 10;


const loadCoordinators = async () => {
    try {
        setLoading(true);
        setError("");

        const data = await getCoordinators(
            debouncedSearch,
            statusFilter,
            currentPage
        );
        console.log(data)

        setCoordinators(data.results);
        setTotalPages(Math.ceil(data.count / pageSize));

    } catch (error) {
        setError("Unable to load coordinators. Please try again.");
        console.log(error)
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    setCurrentPage(1);
}, [debouncedSearch, statusFilter]);

    useEffect(() => {
        
        loadCoordinators();

    }, [debouncedSearch, statusFilter, currentPage]);

    useEffect(()=>{
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500)
        return ()=>{
            clearTimeout(timer)
        }
    }, [search])
    


    const handleViewDetails = async (coordinatorId) => {
        try {
            setDetailsLoading(true);
            setSelectedCoordinator(null);

            const data = await getCoordinatorDetails(coordinatorId);

            setSelectedCoordinator(data);

        } catch (error) {
            alert("Unable to load coordinator details.");
        } finally {
            setDetailsLoading(false);
        }
    };


 const handleStatusChange = (coordinator) => {

    setConfirmCoordinator(coordinator);

};

const handleConfirmStatusChange = async () => {

    if (!confirmCoordinator) {
        return;
    }

    const newStatus = !confirmCoordinator.is_active;

    try {

        setStatusLoading(true);

        await updateCoordinatorStatus(
            confirmCoordinator.id,
            newStatus
        );

        await loadCoordinators();

        if (selectedCoordinator?.id === confirmCoordinator.id) {

            setSelectedCoordinator({
                ...selectedCoordinator,
                is_active: newStatus
            });

        }

        setConfirmCoordinator(null);

    } catch (error) {

        setError("Unable to update coordinator status.");

    } finally {

        setStatusLoading(false);

    }

};



    // Format joined date
    const formatDate = (date) => {

        if (!date) {
            return "—";
        }

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };


    return (

        <div className="min-h-screen bg-[#F7F9FC] p-6 md:p-8">

            {/* Page Header */}
            <div className="mb-8">

                <h1 className="text-2xl font-bold text-[#202B3C]">
                    User Management
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Manage and monitor registered Transplant Coordinators.
                </p>

            </div>


            {/* Search and Filter */}
            <div className="mb-6 flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:flex-row">

                <div className="relative flex-1">

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">

                        <svg
                            className="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
                            <path d="m16 16 4 4" strokeWidth="1.8" />
                        </svg>

                    </span>

                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                    />

                </div>


                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-teal-500 md:w-44"
                >
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

            </div>


            {/* Error Message */}
            {error && (

                <div className="mb-5 rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </div>

            )}


            {/* Coordinator Table */}
            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

                {/* Table Header */}
                <div className="flex flex-col justify-between gap-3 border-b border-gray-100 px-6 py-5 sm:flex-row sm:items-center">

                    <div>

                        <h2 className="font-semibold text-[#263447]">
                            Transplant Coordinators
                        </h2>

                        <p className="mt-1 text-xs text-gray-400">
                            Manage coordinator accounts and access.
                        </p>

                    </div>

                    <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-700">
                        {coordinators.length} Coordinators
                    </span>

                </div>


                {/* Table Content */}
                {loading ? (

                    <div className="p-12 text-center text-sm text-gray-500">
                        Loading coordinators...
                    </div>

                ) : coordinators.length === 0 ? (

                    <div className="p-12 text-center">

                        <p className="font-medium text-gray-600">
                            No coordinators found
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                            Try changing your search or status filter.
                        </p>

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="border-b border-gray-100 bg-[#F8FAFC]">

                                <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">

                                    <th className="px-6 py-4">
                                        Coordinator
                                    </th>

                                    <th className="px-6 py-4">
                                        Email
                                    </th>

                                    <th className="px-6 py-4">
                                        Hospital
                                    </th>

                                    <th className="px-6 py-4">
                                        Status
                                    </th>

                                    <th className="px-6 py-4 text-center">
                                        Actions 
                                    </th>

                                </tr>

                            </thead>


                            <tbody className="divide-y divide-gray-100">

                                {coordinators.map((coordinator) => (

                                    <tr
                                        key={coordinator.id}
                                        className="transition hover:bg-[#F8FAFC]"
                                    >

                                        {/* Coordinator */}
                                        <td className="px-6 py-5">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#48A999] to-[#3976A9] text-sm font-semibold text-white">

                                                    {coordinator.first_name?.charAt(0)}
                                                    {coordinator.last_name?.charAt(0)}

                                                </div>

                                                <div>

                                                    <p className="text-sm font-semibold text-[#263447]">
                                                        {coordinator.full_name}
                                                    </p>

                                                    <p className="mt-1 text-xs text-gray-400">
                                                        Transplant Coordinator
                                                    </p>

                                                </div>

                                            </div>

                                        </td>


                                        {/* Email */}
                                        <td className="px-6 py-5 text-sm text-gray-600">
                                            {coordinator.email}
                                        </td>


                                        {/* Hospital */}
                                        <td className="px-6 py-5 text-sm text-gray-600">
                                            {coordinator.hospital_name || "—"}
                                        </td>
                                        
                                      


                                        {/* Status */}
                                        <td className="px-6 py-5">

                                            {coordinator.is_active ? (

                                                <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">

                                                    <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>

                                                    Active

                                                </span>

                                            ) : (

                                                <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700">

                                                    <span className="h-1.5 w-1.5 rounded-full bg-red-500"></span>

                                                    Inactive

                                                </span>

                                            )}

                                        </td>


                                        {/* Actions */}
                                        <td className="px-6 py-5">

                                            <div className="flex items-center justify-center gap-2">

                                                <button
                                                    onClick={() => handleViewDetails(coordinator.id)}
                                                    className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700"
                                                >
                                                    View
                                                </button>

                                                <button
                                                    onClick={() => handleStatusChange(coordinator)}
                                                    className={`rounded-lg px-3 py-2 text-xs font-medium text-white transition ${
                                                        coordinator.is_active
                                                            ? "bg-red-500 hover:bg-red-600"
                                                            : "bg-gradient-to-r from-[#48A999] to-[#3976A9] hover:opacity-90"
                                                    }`}
                                                >
                                                    {coordinator.is_active
                                                        ? "Deactivate"
                                                        : "Activate"}
                                                </button>



                                                

                                            </div>

                                        </td>

                                         

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>


            {/* Details Loading */}
            {detailsLoading && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172337]/40 backdrop-blur-sm">

                    <div className="rounded-xl bg-white px-8 py-6 text-sm text-gray-600 shadow-xl">
                        Loading coordinator details...
                    </div>

                </div>

            )}


            {/* Coordinator Profile Modal */}
            {selectedCoordinator && (

                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#172337]/50 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedCoordinator(null)}
                >

                    <div
                        className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Profile Header */}
                        <div className="bg-gradient-to-r from-[#48A999] to-[#3976A9] px-7 py-7 text-white">

                            <div className="flex items-start justify-between">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/50 bg-white/20 text-xl font-semibold">

                                        {selectedCoordinator.first_name?.charAt(0)}
                                        {selectedCoordinator.last_name?.charAt(0)}

                                    </div>

                                    <div>

                                        <h2 className="text-xl font-semibold">
                                            {selectedCoordinator.full_name}
                                        </h2>

                                        <p className="mt-1 text-sm text-white/80">
                                            Coordinator Profile
                                        </p>

                                    </div>

                                </div>

                                <button
                                    onClick={() => setSelectedCoordinator(null)}
                                    className="text-2xl text-white/80 transition hover:text-white"
                                >
                                    ×
                                </button>

                            </div>

                        </div>


                        {/* Profile Content */}
                        <div className="p-7">

                            {/* Account Information */}
                            <div className="mb-5 flex items-center justify-between">

                                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                                    Account Information
                                </h3>

                                {selectedCoordinator.is_active ? (

                                    <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">

                                        <span className="h-2 w-2 rounded-full bg-green-500"></span>

                                        Active

                                    </span>

                                ) : (

                                    <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">

                                        <span className="h-2 w-2 rounded-full bg-red-500"></span>

                                        Inactive

                                    </span>

                                )}

                            </div>


                            {/* Role and Joined Date */}
                            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                                <div className="rounded-xl border border-gray-100 bg-[#F8FAFC] p-4">

                                    <p className="text-xs text-gray-400">
                                        Role
                                    </p>

                                    <p className="mt-2 text-sm font-semibold text-[#263447]">
                                        {selectedCoordinator.role_display || "Transplant Coordinator"}
                                    </p>

                                </div>


                                <div className="rounded-xl border border-gray-100 bg-[#F8FAFC] p-4">

                                    <p className="text-xs text-gray-400">
                                        Joined Date
                                    </p>

                                    <p className="mt-2 text-sm font-semibold text-[#263447]">
                                        {formatDate(selectedCoordinator.created_at)}
                                    </p>

                                </div>

                            </div>


                            {/* Hospital Information */}
                            <div className="mb-6">

                                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Assigned Hospital
                                </p>

                                {selectedCoordinator.hospitals?.length > 0 ? (

                                    selectedCoordinator.hospitals.map((hospital) => (

                                        <div
                                            key={hospital.id}
                                            className="rounded-xl border border-teal-100 bg-teal-50/50 p-4"
                                        >

                                            <div className="flex items-start gap-3">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal-700">

                                                    <svg
                                                        className="h-5 w-5"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeWidth="1.7"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9h.01M9 13h.01M9 17h.01M13 9h.01M13 13h.01M13 17h.01"
                                                        />
                                                    </svg>

                                                </div>

                                                <div className="flex-1">

                                                    <p className="font-semibold text-[#263447]">
                                                        {hospital.hospital_name}
                                                    </p>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        Hospital Code: {hospital.hospital_code}
                                                    </p>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        Hospital Status: {hospital.hospital_status}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    ))

                                ) : (

                                    <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
                                        No hospital assigned.
                                    </p>

                                )}

                            </div>


                            {/* Contact Information */}
                            <div className="border-t border-gray-100 pt-5">

                                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Contact Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    <div>

                                        <p className="text-xs text-gray-400">
                                            Email Address
                                        </p>

                                        <p className="mt-1 break-all text-sm font-medium text-gray-700">
                                            {selectedCoordinator.email}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-xs text-gray-400">
                                            Phone Number
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-700">
                                            {selectedCoordinator.phone || "Not provided"}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* Modal Footer */}
                        <div className="flex justify-end border-t border-gray-100 bg-gray-50 px-7 py-4">

                            <button
                                onClick={() => setSelectedCoordinator(null)}
                                className="rounded-lg bg-gradient-to-r from-[#48A999] to-[#3976A9] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}


            {/* Activate / Deactivate Confirmation Modal */}
{confirmCoordinator && (

    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#172337]/50 p-4 backdrop-blur-sm">

        <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">

            {/* Modal Icon */}
            <div className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full ${
                confirmCoordinator.is_active
                    ? "bg-red-100 text-red-600"
                    : "bg-teal-100 text-teal-600"
            }`}>

                {confirmCoordinator.is_active ? (

                    <svg
                        className="h-8 w-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>

                ) : (

                    <svg
                        className="h-8 w-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                        />
                    </svg>

                )}

            </div>


            {/* Title */}
            <h2 className="mb-2 text-center text-xl font-bold text-[#263447]">

                {confirmCoordinator.is_active
                    ? "Deactivate Coordinator?"
                    : "Activate Coordinator?"}

            </h2>


            {/* Description */}
            <p className="mb-2 text-center text-sm leading-6 text-gray-500">

                Are you sure you want to {confirmCoordinator.is_active
                    ? "deactivate"
                    : "activate"} this coordinator?

            </p>

            <p className="mb-6 text-center text-sm font-semibold text-[#263447]">
                {confirmCoordinator.full_name}
            </p>


            {/* Actions */}
            <div className="flex justify-center gap-3">

                <button
                    type="button"
                    onClick={() => setConfirmCoordinator(null)}
                    disabled={statusLoading}
                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                    Cancel
                </button>


                <button
                    type="button"
                    onClick={handleConfirmStatusChange}
                    disabled={statusLoading}
                    className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        confirmCoordinator.is_active
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-gradient-to-r from-[#48A999] to-[#3976A9] hover:opacity-90"
                    }`}
                >

                    {statusLoading
                        ? "Processing..."
                        : confirmCoordinator.is_active
                            ? "Yes, Deactivate"
                            : "Yes, Activate"}

                </button>

            </div>

        </div>

    </div>

)}



{/* Pagination */}
{!loading && coordinators.length > 0 && (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-100 px-6 py-4 sm:flex-row">

        <p className="text-sm text-gray-500">
            Page {currentPage} of {totalPages}
        </p>

        <div className="flex items-center gap-2">

            <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
                Previous
            </button>

            <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
                Next
            </button>

        </div>

    </div>
)}

        </div>

    );
}

export default UserManagement;
