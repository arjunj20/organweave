
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getHospitalById } from "../services/HospitalServices";

const HospitalDetailsPage = () => {
    const { hospitalId } = useParams();
    const navigate = useNavigate();

    const [hospital, setHospital] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get hospital details from backend
    useEffect(() => {
        const fetchHospital = async () => {
            try {
                const data = await getHospitalById(hospitalId);
                setHospital(data);
            } catch (error) {
                console.log(error);
                setError("Unable to load hospital details.");
            } finally {
                setLoading(false);
            }
        };

        fetchHospital();
    }, [hospitalId]);

    // Loading
    if (loading) {
        return (
            <div className="p-10 text-center text-slate-500">
                Loading hospital details...
            </div>
        );
    }

    // Error
    if (error || !hospital) {
        return (
            <div className="p-10 text-center">
                <p className="text-red-600">
                    {error || "Hospital not found."}
                </p>

                <button
                    onClick={() => navigate("/admin/hospitals")}
                    className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-white"
                >
                    Back to Hospitals
                </button>
            </div>
        );
    }

    const location = hospital.location;
    const contactInfo = hospital.contact_info;
    const contactPerson = hospital.contact_person;
    const coordinator = hospital.coordinator;

    return (
        <div className="mx-auto max-w-7xl space-y-6">

            {/* Back Button */}
            <button
                onClick={() => navigate("/admin/hospitals")}
                className="text-sm font-medium text-teal-700 hover:text-teal-800"
            >
                ← Back to Hospitals
            </button>

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Hospital Details
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        View registered hospital information.
                    </p>
                </div>

                <div className="flex items-center gap-3">

                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        hospital.status === "ACTIVE"
                            ? "bg-green-50 text-green-700"
                            : "bg-slate-100 text-slate-600"
                    }`}>
                        {hospital.status === "ACTIVE" ? "Active" : "Inactive"}
                    </span>

                    <button
                        onClick={() =>
                            navigate(`/admin/hospitals/${hospital.id}/edit`)
                        }
                        className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                    >
                        Edit Hospital
                    </button>

                </div>
            </div>

            {/* Hospital Basic Information */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <h2 className="mb-5 text-lg font-semibold text-slate-800">
                    Basic Information
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <div>
                        <p className="text-xs text-slate-500">Hospital Name</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {hospital.official_name}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Hospital Code</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {hospital.hospital_code}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Registration ID</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {hospital.registration_id}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Registered On</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {hospital.created_at
                                ? new Date(hospital.created_at).toLocaleDateString()
                                : "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Last Updated</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {hospital.updated_at
                                ? new Date(hospital.updated_at).toLocaleDateString()
                                : "-"}
                        </p>
                    </div>

                </div>
            </div>

            {/* Location Information */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <h2 className="mb-5 text-lg font-semibold text-slate-800">
                    Location Information
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <div>
                        <p className="text-xs text-slate-500">Country</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.country || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">State</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.state || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">District</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.district || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">City</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.city || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Postal Code</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.postal_code || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Address Line 1</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.address_line_1 || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Address Line 2</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.address_line_2 || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Latitude</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.latitude ?? "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Longitude</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {location?.longitude ?? "-"}
                        </p>
                    </div>

                </div>
            </div>

            {/* Official Contact Information */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <h2 className="mb-5 text-lg font-semibold text-slate-800">
                    Official Contact Information
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    <div>
                        <p className="text-xs text-slate-500">Official Email</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {contactInfo?.official_email || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">Official Phone</p>
                        <p className="mt-1 font-medium text-slate-800">
                            {contactInfo?.official_phone || "-"}
                        </p>
                    </div>

                </div>
            </div>

            {/* Contact Person */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <h2 className="mb-5 text-lg font-semibold text-slate-800">
                    Contact Person
                </h2>

                {contactPerson ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                            <p className="text-xs text-slate-500">Full Name</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {contactPerson.full_name}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Designation</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {contactPerson.designation}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Email</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {contactPerson.email}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Phone</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {contactPerson.phone}
                            </p>
                        </div>

                    </div>
                ) : (
                    <p className="text-sm text-slate-500">
                        No contact person registered.
                    </p>
                )}
            </div>

            {/* Transplant Coordinator */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <h2 className="mb-5 text-lg font-semibold text-slate-800">
                    Transplant Coordinator
                </h2>

                {coordinator ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                            <p className="text-xs text-slate-500">Coordinator Name</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {coordinator.name || "-"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Email</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {coordinator.email || "-"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Phone</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {coordinator.phone || "-"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Account Status</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {coordinator.account_status || "-"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Invitation Status</p>
                            <p className="mt-1 font-medium text-slate-800">
                                {coordinator.invitation_status || "-"}
                            </p>
                        </div>

                    </div>
                ) : (
                    <p className="text-sm text-slate-500">
                        No coordinator assigned to this hospital.
                    </p>
                )}
            </div>

        </div>
    );
};

export default HospitalDetailsPage;
