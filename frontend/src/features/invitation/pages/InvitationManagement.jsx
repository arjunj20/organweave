
import { useEffect, useState } from "react";

import {
    getInvitations,
    resendInvitation,
    revokeInvitation
} from "../services/InvitationServices";

import CreateInvitationModal from "../components/CreateInvitationModal";

function InvitationManagement() {

    const [invitations, setInvitations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("")
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const loadInvitations = async (search = "", status="") => {
        try {
            setLoading(true);
            setError("");

            const data = await getInvitations(search, status);
            setInvitations(data);

        } catch (error) {
            setError("Failed to load invitations.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadInvitations(debouncedSearch, statusFilter);

    }, [debouncedSearch, statusFilter]);

    useEffect(()=>{
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
        }, 500)
        return ()=>{
            clearTimeout(timer)
        }
    }, [searchTerm]) 

    const handleResend = async (id) => {
        try {
            await resendInvitation(id);

            alert("Invitation resent successfully.");

            loadInvitations(debouncedSearch, statusFilter);

        } catch (error) {
            alert("Failed to resend invitation.");
        }
    };

    const handleRevoke = async (id) => {

        const confirmRevoke = window.confirm(
            "Are you sure you want to revoke this invitation?"
        );

        if (!confirmRevoke) {
            return;
        }

        try {
            await revokeInvitation(id);

            alert("Invitation revoked successfully.");

            loadInvitations(debouncedSearch, statusFilter);

        } catch (error) {
            alert("Failed to revoke invitation.");
        }
    };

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

    const getInitials = (email) => {
        return email
            .split("@")[0]
            .split(/[._-]/)
            .slice(0, 2)
            .map((word) => word.charAt(0).toUpperCase())
            .join("");
    };

    const getRoleName = (role) => {
        return role
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    };

    const filteredInvitations = invitations

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="text-sm text-slate-500">
                    Loading invitations...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-100 bg-red-50 p-6">
                <p className="text-sm text-red-600">{error}</p>

                <button
                    onClick={() => loadInvitations(debouncedSearch, statusFilter)}
                    className="mt-3 text-sm font-semibold text-teal-700"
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
                        Track and manage invitations sent to hospital employees.
                    </p>
                </div>

                <div className="flex items-center gap-3">

                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
                    >
                        + Create Invitation
                    </button>

                    {/* Refresh Button */}
                    <button
                        onClick={() => loadInvitations(debouncedSearch, statusFilter)}
                        className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 hover:border-teal-500 hover:text-teal-700"
                    >
                        Refresh
                    </button>

                </div>
            </div>

<div className="flex flex-col gap-3 sm:flex-row">

    {/* Search */}
    <div className="relative flex-1">

        <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by email, hospital or role..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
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
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
        >

            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="EXPIRED">Expired</option>
            <option value="REVOKED">Revoked</option>

        </select>

    </div>

</div>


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

                            {filteredInvitations.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-5 py-12 text-center text-sm text-slate-500"
                                    >
                                        {searchTerm
                                            ? "No matching invitations found."
                                            : "No invitations found."}
                                    </td>
                                </tr>

                            ) : (

                                filteredInvitations.map((invitation) => (

                                    <tr
                                        key={invitation.id}
                                        className="border-b border-slate-100 transition hover:bg-slate-50"
                                    >

                                        {/* Recipient Email */}
                                        <td className="px-5 py-5">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-sm font-semibold text-teal-700">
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

                                        <td className="px-5 py-5">
                                            <p className="text-sm font-medium text-slate-700">
                                                {invitation.hospital_name || "-"}
                                            </p>
                                        </td>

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

                                        <td className="px-5 py-5 text-sm text-slate-600">
                                            {formatDate(invitation.last_sent_at)}
                                        </td>

                                        {/* Expiry Date */}
                                        <td className="px-5 py-5 text-sm text-slate-600">
                                            {formatDate(invitation.expires_at)}
                                        </td>

                                        <td className="px-5 py-5">

                                            <div className="flex items-center justify-center gap-4">

                                                {(invitation.display_status === "PENDING" ||
                                                    invitation.display_status === "EXPIRED") && (

                                                    <button
                                                        onClick={() => handleResend(invitation.id)}
                                                        className="text-sm font-semibold text-teal-700 hover:text-teal-900"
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

                {/* Table Footer */}
                <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">

                    <p className="text-xs text-slate-500">
                        Showing {filteredInvitations.length} of {invitations.length} invitations
                    </p>

                </div>

            </div>

            {showCreateModal && (
                <CreateInvitationModal
                    userRole="system_admin"
                    onClose={() => setShowCreateModal(false)}
                    onSuccess={() => loadInvitations(debouncedSearch, statusFilter)}
                />
            )}

        </div>
    );
}

export default InvitationManagement;
