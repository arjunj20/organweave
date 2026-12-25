
import { useEffect, useState } from "react";

import {
    getInvitations,
    resendInvitation,
    revokeInvitation
} from "../services/InvitationServices";

import CreateInvitationModal from "../components/CreateInvitationModal";

function CoordinatorInvitationManagement() {

    const [invitations, setInvitations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    const [confirmAction, setConfirmAction] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);


    // Load invitations
    const loadInvitations = async (
        search = "",
        status = "",
        page = 1,
        showLoader = true
    ) => {

        try {

            if (showLoader) {
                setLoading(true);
            }

            setError("");

            const data = await getInvitations(search, status, page);

            setInvitations(data.results);
            setTotalCount(data.count);
            setTotalPages(Math.ceil(data.count / 10));

        } catch (error) {

            setError("Failed to load invitations.");

        } finally {

            if (showLoader) {
                setLoading(false);
            }

        }

    };


    // Initial load and filter changes
    useEffect(() => {

        loadInvitations(
            debouncedSearch,
            statusFilter,
            currentPage
        );

    }, [debouncedSearch, statusFilter, currentPage]);


    // Search debounce
    useEffect(() => {

        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 500);

        return () => {
            clearTimeout(timer);
        };

    }, [searchTerm]);


    // Reset page when search or filter changes
    useEffect(() => {

        setCurrentPage(1);

    }, [debouncedSearch, statusFilter]);


    // Resend invitation
    const handleResend = (id) => {

        setConfirmAction({
            type: "resend",
            id: id
        });

    };


    // Revoke invitation
    const handleRevoke = (id) => {

        setConfirmAction({
            type: "revoke",
            id: id
        });

    };


    // Confirm resend or revoke
    const handleConfirmAction = async () => {

        if (!confirmAction) {
            return;
        }

        try {

            setActionLoading(true);

            if (confirmAction.type === "resend") {

                await resendInvitation(confirmAction.id);

            } else if (confirmAction.type === "revoke") {

                await revokeInvitation(confirmAction.id);

            }

            setConfirmAction(null);

            await loadInvitations(
                debouncedSearch,
                statusFilter,
                currentPage,
                false
            );

        } catch (error) {

            setError("The requested action failed. Please try again.");

        } finally {

            setActionLoading(false);

        }

    };


    // Format date
    const formatDate = (date) => {

        if (!date) {
            return "-";
        }

        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    };


    // Get initials
    const getInitials = (email) => {

        return email
            .split("@")[0]
            .split(/[._-]/)
            .slice(0, 2)
            .map((word) => word.charAt(0).toUpperCase())
            .join("");

    };


    // Format role name
    const getRoleName = (role) => {

        return role
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

    };


    // Clear filters
    const handleClearFilters = () => {

        setSearchTerm("");
        setDebouncedSearch("");
        setStatusFilter("");
        setCurrentPage(1);

    };


    // Loading
    if (loading) {

        return (

            <div className="flex min-h-64 items-center justify-center">

                <p className="text-sm text-slate-500">
                    Loading invitations...
                </p>

            </div>

        );

    }


    // Error
    if (error) {

        return (

            <div className="rounded-xl border border-red-100 bg-red-50 p-6">

                <p className="text-sm text-red-600">
                    {error}
                </p>

                <button
                    onClick={() => loadInvitations(
                        debouncedSearch,
                        statusFilter,
                        currentPage
                    )}
                    className="mt-3 text-sm font-semibold text-indigo-700"
                >
                    Try Again
                </button>

            </div>

        );

    }


    return (

        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-2xl font-bold text-slate-800">
                        Invitation Management
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Invite and manage OPO Coordinators and Surgeons
                        in your hospital.
                    </p>

                </div>

                <div className="flex items-center gap-3">

                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        + Create Invitation
                    </button>

                    {/* Refresh Button */}
                    <button
                        onClick={() => loadInvitations(
                            debouncedSearch,
                            statusFilter,
                            currentPage
                        )}
                        className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 hover:border-indigo-500 hover:text-indigo-700"
                    >
                        Refresh
                    </button>

                </div>

            </div>


            {/* Search and Filters */}
            <div className="flex flex-col gap-3 sm:flex-row">

                {/* Search */}
                <div className="relative flex-1">

                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        placeholder="Search by email, hospital or role..."
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />

                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        ⌕
                    </span>

                </div>


                {/* Status Filter */}
                <div className="sm:w-52">

                    <select
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    >

                        <option value="">
                            All Statuses
                        </option>

                        <option value="PENDING">
                            Pending
                        </option>

                        <option value="ACCEPTED">
                            Accepted
                        </option>

                        <option value="EXPIRED">
                            Expired
                        </option>

                        <option value="REVOKED">
                            Revoked
                        </option>

                    </select>

                </div>


                {/* Clear Filters */}
                <button
                    onClick={handleClearFilters}
                    disabled={!searchTerm && !statusFilter}
                    className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-500 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <span className="flex items-center gap-2">
                        Clear
                    </span>
                </button>

            </div>


            {/* Invitation Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[950px] text-left">

                        <thead className="bg-slate-50">

                            <tr className="border-b border-slate-200">

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Recipient Email
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Hospital
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Invitation Status
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Sent Date
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Expiry Date
                                </th>

                                <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Actions
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {invitations.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="px-5 py-12 text-center text-sm text-slate-500"
                                    >
                                        {debouncedSearch || statusFilter
                                            ? "No matching invitations found."
                                            : "No invitations found."}
                                    </td>

                                </tr>

                            ) : (

                                invitations.map((invitation) => (

                                    <tr
                                        key={invitation.id}
                                        className="border-b border-slate-100 transition hover:bg-slate-50"
                                    >

                                        {/* Email and Role */}
                                        <td className="px-5 py-5">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                                                    {getInitials(invitation.email)}
                                                </div>

                                                <div>

                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {invitation.email}
                                                    </p>

                                                    <p className="mt-1 text-xs text-slate-400">
                                                        {getRoleName(invitation.role_name)}
                                                    </p>

                                                </div>

                                            </div>

                                        </td>


                                        {/* Hospital */}
                                        <td className="px-5 py-5">

                                            <p className="text-sm font-medium text-slate-700">
                                                {invitation.hospital_name || "-"}
                                            </p>

                                        </td>


                                        {/* Status */}
                                        <td className="px-5 py-5">

                                            <span
                                                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                                                    invitation.display_status === "PENDING"
                                                        ? "bg-amber-50 text-amber-700"
                                                        : invitation.display_status === "ACCEPTED"
                                                        ? "bg-emerald-50 text-emerald-700"
                                                        : invitation.display_status === "EXPIRED"
                                                        ? "bg-slate-100 text-slate-600"
                                                        : "bg-rose-50 text-rose-700"
                                                }`}
                                            >

                                                <span className="h-1.5 w-1.5 rounded-full bg-current"></span>

                                                {invitation.display_status}

                                            </span>

                                        </td>


                                        {/* Sent Date */}
                                        <td className="px-5 py-5 text-sm text-slate-600">
                                            {formatDate(invitation.last_sent_at)}
                                        </td>


                                        {/* Expiry Date */}
                                        <td className="px-5 py-5 text-sm text-slate-600">
                                            {formatDate(invitation.expires_at)}
                                        </td>


                                        {/* Actions */}
                                        <td className="px-5 py-5">

                                            <div className="flex items-center justify-center gap-4">

                                                {(invitation.display_status === "PENDING" ||
                                                    invitation.display_status === "EXPIRED") && (

                                                    <button
                                                        onClick={() => handleResend(invitation.id)}
                                                        className="text-sm font-semibold text-indigo-700 hover:text-indigo-900"
                                                    >
                                                        Resend
                                                    </button>

                                                )}


                                                {invitation.display_status === "PENDING" && (

                                                    <button
                                                        onClick={() => handleRevoke(invitation.id)}
                                                        className="text-sm font-semibold text-rose-600 hover:text-rose-800"
                                                    >
                                                        Revoke
                                                    </button>

                                                )}

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>


                {/* Pagination Footer */}
                <div className="flex flex-col gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-xs text-slate-500">

                        Showing {totalCount === 0
                            ? 0
                            : (currentPage - 1) * 10 + 1}

                        {" - "}

                        {(currentPage - 1) * 10 + invitations.length}

                        {" of "}

                        {totalCount} invitations

                    </p>


                    <div className="flex items-center gap-3">

                        <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:border-indigo-500 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>


                        <span className="text-sm text-slate-600">
                            Page {currentPage} of {totalPages}
                        </span>


                        <button
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:border-indigo-500 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>

                    </div>

                </div>

            </div>


            {/* Create Invitation Modal */}
            {showCreateModal && (

                <CreateInvitationModal
                    userRole="transplant_coordinator"
                    onClose={() => setShowCreateModal(false)}
                    onSuccess={() => loadInvitations(
                        debouncedSearch,
                        statusFilter,
                        currentPage,
                        false
                    )}
                />

            )}


            {/* Resend / Revoke Confirmation Modal */}
            {confirmAction && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

                        <div className="mb-4 flex items-center gap-3">

                            <div
                                className={`flex h-11 w-11 items-center justify-center rounded-full ${
                                    confirmAction.type === "revoke"
                                        ? "bg-red-100 text-red-600"
                                        : "bg-indigo-100 text-indigo-600"
                                }`}
                            >

                                <span className="text-xl">
                                    {confirmAction.type === "revoke" ? "!" : "↻"}
                                </span>

                            </div>


                            <h2 className="text-lg font-semibold text-slate-800">

                                {confirmAction.type === "resend"
                                    ? "Resend Invitation?"
                                    : "Revoke Invitation?"}

                            </h2>

                        </div>


                        <p className="mb-6 text-sm leading-6 text-slate-600">

                            {confirmAction.type === "resend"
                                ? "Are you sure you want to resend this invitation? The recipient will receive another invitation email."
                                : "Are you sure you want to revoke this invitation? The recipient will no longer be able to use this invitation link."}

                        </p>


                        <div className="flex justify-end gap-3">

                            <button
                                type="button"
                                onClick={() => setConfirmAction(null)}
                                disabled={actionLoading}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>


                            <button
                                type="button"
                                onClick={handleConfirmAction}
                                disabled={actionLoading}
                                className={`rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50 ${
                                    confirmAction.type === "revoke"
                                        ? "bg-red-600 hover:bg-red-700"
                                        : "bg-indigo-600 hover:bg-indigo-700"
                                }`}
                            >

                                {actionLoading
                                    ? "Processing..."
                                    : confirmAction.type === "resend"
                                    ? "Yes, Resend"
                                    : "Yes, Revoke"}

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}

export default CoordinatorInvitationManagement;
