
import { useEffect, useState } from "react";

import { createInvitation } from "../services/InvitationServices";
import { getHospitals } from "../../hospital/services/HospitalServices";

function CreateInvitationModal({ userRole, onClose, onSuccess }) {

    const isSystemAdmin = userRole === "system_admin";
    const isCoordinator = userRole === "transplant_coordinator";

    const [email, setEmail] = useState("");

    const [roleName, setRoleName] = useState(
        isSystemAdmin ? "transplant_coordinator" : ""
    );

    const [hospitalId, setHospitalId] = useState("");
    const [hospitals, setHospitals] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Load hospitals only for System Admin
    useEffect(() => {

        if (isSystemAdmin) {
            loadHospitals();
        }

    }, [isSystemAdmin]);

    const loadHospitals = async () => {
        try {
            const response = await getHospitals();

            setHospitals(response.results || response);

        } catch (error) {
            setError("Unable to load hospitals.");
        }
    };

    // Submit invitation
    const handleSubmit = async (event) => {

        event.preventDefault();
        setError("");

        if (!isSystemAdmin && !isCoordinator) {
            setError("You are not authorized to create invitations.");
            return;
        }

        if (isCoordinator &&
            !["opo_coordinator", "surgeon"].includes(roleName)) {
            setError("Please select a valid role.");
            return;
        }

        const invitationData = {
            email: email.trim(),
            role_name: roleName,
        };

        // Only System Admin can select a hospital.
        if (isSystemAdmin) {

            if (!hospitalId) {
                setError("Please select a hospital.");
                return;
            }

            invitationData.hospital_id = hospitalId;
        }

        try {

            setLoading(true);

            await createInvitation(invitationData);

            alert("Invitation sent successfully.");

            await onSuccess();

            onClose();

        } catch (error) {

            const responseData = error.response?.data;

            if (responseData) {
                setError(
                    responseData.error ||
                    responseData.detail ||
                    JSON.stringify(responseData)
                );
            } else {
                setError("Unable to send invitation.");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-xl">

                {/* Header */}
                <div className="mb-6">

                    <h2 className="text-xl font-bold text-slate-800">
                        Create Invitation
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Send an invitation to join OrganWeave.
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    {/* Email */}
                    <div className="mb-5">

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="Enter email address"
                            required
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />

                    </div>

                    {/* Role */}
                    <div className="mb-5">

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Select Role
                        </label>

                        {isSystemAdmin ? (

                            <input
                                type="text"
                                value="Transplant Coordinator"
                                disabled
                                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500"
                            />

                        ) : (

                            <select
                                value={roleName}
                                onChange={(event) => setRoleName(event.target.value)}
                                required
                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            >

                                <option value="">
                                    Select role
                                </option>

                                <option value="opo_coordinator">
                                    OPO Coordinator
                                </option>

                                <option value="surgeon">
                                    Surgeon
                                </option>

                            </select>

                        )}

                    </div>

                    {/* Hospital - System Admin only */}
                    {isSystemAdmin && (

                        <div className="mb-5">

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Select Hospital
                            </label>

                            <select
                                value={hospitalId}
                                onChange={(event) => setHospitalId(event.target.value)}
                                required
                                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            >

                                <option value="">
                                    Select hospital
                                </option>

                                {hospitals.map((hospital) => (

                                    <option
                                        key={hospital.id}
                                        value={hospital.id}
                                    >
                                        {hospital.official_name}
                                    </option>

                                ))}

                            </select>

                        </div>

                    )}

                    {/* Coordinator hospital information */}
                    {isCoordinator && (

                        <div className="mb-5 rounded-lg border border-indigo-100 bg-indigo-50 p-4">

                            <p className="text-sm text-indigo-800">
                                <span className="font-semibold">
                                    Hospital assignment
                                </span>
                                <br />

                                The invitee will automatically be assigned
                                to your hospital.
                            </p>

                        </div>

                    )}

                    {/* Error */}
                    {error && (

                        <div className="mb-4 rounded-lg border border-red-100 bg-red-50 p-3">

                            <p className="text-sm text-red-600">
                                {error}
                            </p>

                        </div>

                    )}

                    {/* Actions */}
                    <div className="mt-7 flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? "Sending..." : "Send Invitation"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CreateInvitationModal;
