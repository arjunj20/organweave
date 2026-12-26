
import { useEffect, useState } from "react";
import {
    getStaff,
    getStaffDetails,
    updateStaffStatus,
} from "../services/StaffServices";

const CoordinatorUserManagement = () => {
    const [staff, setStaff] = useState([]);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("");
    const [accountStatus, setAccountStatus] = useState("");

    const [selectedStaff, setSelectedStaff] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const pageSize = 10;

const loadStaff = async () => {

    try {

        setLoading(true);
        setError("");

        const data = await getStaff(
            debouncedSearch,
            role,
            accountStatus,
            currentPage
        );

        setStaff(data.results);

        setTotalPages(Math.ceil(data.count / pageSize));

    } catch (error) {

        setError(
            error.response?.data?.error ||
            "Unable to load staff members."
        );

    } finally {

        setLoading(false);

    }

};

useEffect(() => {

    loadStaff();

}, [debouncedSearch, role, accountStatus, currentPage]);


useEffect(() => {

    const timer = setTimeout(() => {

        setDebouncedSearch(search);

    }, 500);

    return () => {

        clearTimeout(timer);

    };

}, [search]);


useEffect(() => {

        setCurrentPage(1);

    }, [debouncedSearch, role, accountStatus]);


    const handleViewDetails = async (staffId) => {
        try {
            setError("");

            const data = await getStaffDetails(staffId);
            setSelectedStaff(data);

        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Unable to load staff details."
            );
        }
    };

    const handleStatusChange = async (member) => {
        const nextStatus = !member.is_active;

        const confirmed = window.confirm(
            `Are you sure you want to ${
                nextStatus ? "activate" : "deactivate"
            } ${member.full_name}?`
        );

        if (!confirmed) return;

        try {
            setUpdatingId(member.id);
            setError("");

            await updateStaffStatus(member.id, nextStatus);

            await loadStaff();

            if (selectedStaff?.id === member.id) {
                const updatedDetails = await getStaffDetails(member.id);
                setSelectedStaff(updatedDetails);
            }

        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Unable to update the staff account."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const getRoleLabel = (roleName) => {
        const roles = {
            opo_coordinator: "OPO Coordinator",
            surgeon: "Surgeon",
        };

        return roles[roleName] || roleName;
    };

    return (
        <div className="space-y-6 p-6">

            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    User Management
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Manage OPO Coordinators and Surgeons in your hospital.
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-4 rounded-xl border bg-white p-4 md:grid-cols-3">

                <input
                    type="text"
                    placeholder="Search by name or email"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="rounded-lg border px-4 py-2 text-sm outline-none focus:border-teal-500"
                />

                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="rounded-lg border px-4 py-2 text-sm outline-none focus:border-teal-500"
                >
                    <option value="">All Roles</option>
                    <option value="opo_coordinator">
                        OPO Coordinator
                    </option>
                    <option value="surgeon">
                        Surgeon
                    </option>
                </select>

                <select
                    value={accountStatus}
                    onChange={(e) => setAccountStatus(e.target.value)}
                    className="rounded-lg border px-4 py-2 text-sm outline-none focus:border-teal-500"
                >
                    <option value="">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

            </div>

            {/* Staff Table */}
            <div className="overflow-hidden rounded-xl border bg-white">

                <div className="border-b px-5 py-4">
                    <h2 className="font-semibold text-gray-900">
                        Hospital Staff
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        {staff.length} staff member(s) found
                    </p>
                </div>

                {loading ? (
                    <div className="p-8 text-center text-gray-500">
                        Loading staff members...
                    </div>
                ) : staff.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        No staff members found.
                    </div>
                ) : (
                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm">

                            <thead className="bg-gray-50 text-gray-600">
                                <tr>
                                    <th className="px-5 py-3">Name</th>
                                    <th className="px-5 py-3">Email</th>
                                    <th className="px-5 py-3">Role</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">

                                {staff.map((member) => (
                                    <tr key={member.id}>

                                        <td className="px-5 py-4 font-medium text-gray-900">
                                            {member.full_name}
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                            {member.email}
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                            {getRoleLabel(member.role_name)}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                    member.is_active
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-gray-100 text-gray-600"
                                                }`}
                                            >
                                                {member.is_active
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>
                                        </td>

                                        <td className="space-x-3 whitespace-nowrap px-5 py-4">

                                            <button
                                                onClick={() =>
                                                    handleViewDetails(member.id)
                                                }
                                                className="font-medium text-teal-700 hover:underline"
                                            >
                                                View
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleStatusChange(member)
                                                }
                                                disabled={updatingId === member.id}
                                                className="font-medium text-blue-700 hover:underline disabled:opacity-50"
                                            >
                                                {updatingId === member.id
                                                    ? "Updating..."
                                                    : member.is_active
                                                        ? "Deactivate"
                                                        : "Activate"}
                                            </button>

                                        </td>
                                    </tr>
                                ))}

                            </tbody>
                        </table>

                    </div>
                )}

            </div>

            {/* Staff Details Modal */}
            {selectedStaff && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    onClick={() => setSelectedStaff(null)}
                >

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="staff-details-title"
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                    >

                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b px-6 py-5">

                            <div>
                                <h2
                                    id="staff-details-title"
                                    className="text-xl font-semibold text-gray-900"
                                >
                                    Staff Details
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    View hospital staff information
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedStaff(null)}
                                aria-label="Close modal"
                                className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                            >
                                ✕
                            </button>

                        </div>

                        {/* Modal Body */}
                        <div className="space-y-6 p-6">

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Full Name
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {selectedStaff.full_name}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Email
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {selectedStaff.email}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Phone
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {selectedStaff.phone || "Not provided"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Role
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {getRoleLabel(selectedStaff.role_name)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Account Status
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {selectedStaff.is_active
                                            ? "Active"
                                            : "Inactive"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Email Verified
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {selectedStaff.email_verified
                                            ? "Yes"
                                            : "No"}
                                    </p>
                                </div>

                            </div>

                            {selectedStaff.hospitals?.length > 0 && (
                                <div className="border-t pt-5">

                                    <h3 className="mb-3 font-semibold text-gray-900">
                                        Hospital Information
                                    </h3>

                                    {selectedStaff.hospitals.map((hospital) => (
                                        <div
                                            key={hospital.id}
                                            className="rounded-lg border bg-gray-50 p-4"
                                        >
                                            <p className="font-medium text-gray-900">
                                                {hospital.hospital_name}
                                            </p>

                                            <p className="mt-1 text-sm text-gray-500">
                                                Code: {hospital.hospital_code}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                Status: {hospital.hospital_status}
                                            </p>
                                        </div>
                                    ))}

                                </div>
                            )}

                        </div>

                        {/* Modal Footer */}
                        <div className="flex justify-end border-t px-6 py-4">

                            <button
                                onClick={() => setSelectedStaff(null)}
                                className="rounded-lg bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                            >
                                Close
                            </button>

                        </div>

                    </div>
                </div>
            )}

            {/* Pagination */}
{!loading && staff.length > 0 && (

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
};

export default CoordinatorUserManagement;
