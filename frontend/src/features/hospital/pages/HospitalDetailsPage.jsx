
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getHospitalById } from "../services/HospitalServices";

const HospitalDetailsPage = () => {
    const { hospitalId } = useParams();
    const navigate = useNavigate();

    const [hospital, setHospital] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHospital = async () => {
            try {
                const data = await getHospitalById(hospitalId);
                setHospital(data);
                console.log(hospital)
            } catch (error) {
                console.log(error);
                setError("Unable to load hospital details.");
            } finally {
                setLoading(false);
            }
        };

        fetchHospital();
    }, [hospitalId]);

    if (loading) {
        return (
            <div className="p-10 text-center text-slate-500">
                Loading hospital details...
            </div>
        );
    }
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
    <div className="mx-auto max-w-7xl space-y-7 pb-10">

        <button
            onClick={() => navigate("/admin/hospitals")}
            className="group flex items-center gap-2 text-sm font-medium text-slate-500 transition-all duration-300 hover:-translate-x-1 hover:text-teal-700"
        >
            <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
                ←
            </span>
            Back to Hospitals
        </button>


        <div className="relative overflow-hidden rounded-2xl border border-teal-100 bg-gradient-to-br from-white via-white to-teal-50 p-7 shadow-sm transition-shadow duration-300 hover:shadow-md">

            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-teal-100/40 blur-3xl"></div>

            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">

                <div className="flex items-center gap-5">

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-2xl font-bold text-white shadow-lg shadow-teal-700/20 transition-transform duration-300 hover:scale-105">
                        {hospital.official_name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-teal-700">
                            Hospital Profile
                        </p>

                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                            {hospital.official_name}
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Hospital Code:
                            <span className="ml-2 font-semibold text-slate-700">
                                {hospital.hospital_code}
                            </span>
                        </p>
                    </div>

                </div>


                <div className="flex flex-wrap items-center gap-3">

                    <span
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                            hospital.status === "ACTIVE"
                                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                                : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                        }`}
                    >
                        <span
                            className={`h-2 w-2 rounded-full ${
                                hospital.status === "ACTIVE"
                                    ? "animate-pulse bg-emerald-500"
                                    : "bg-slate-400"
                            }`}
                        ></span>

                        {hospital.status === "ACTIVE" ? "Active" : "Inactive"}
                    </span>

                    <button
                        onClick={() =>
                            navigate(`/admin/hospitals/${hospital.id}/edit`)
                        }
                        className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-lg active:translate-y-0"
                    >
                        Edit Hospital
                        <span className="ml-2">↗</span>
                    </button>

                </div>

            </div>
        </div>


        <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-200 hover:shadow-md">

            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-xl text-teal-700 transition-transform duration-300 group-hover:scale-110">
                    🏥
                </div>

                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Basic Information
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                        General hospital registration details
                    </p>
                </div>

            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Hospital Name
                    </p>
                    <p className="mt-2 font-semibold text-slate-800">
                        {hospital.official_name}
                    </p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Hospital Code
                    </p>
                    <p className="mt-2 font-semibold text-slate-800">
                        {hospital.hospital_code}
                    </p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Registration ID
                    </p>
                    <p className="mt-2 font-semibold text-slate-800">
                        {hospital.registration_id}
                    </p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Registered On
                    </p>
                    <p className="mt-2 font-semibold text-slate-800">
                        {hospital.created_at
                            ? new Date(hospital.created_at).toLocaleDateString()
                            : "-"}
                    </p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Last Updated
                    </p>
                    <p className="mt-2 font-semibold text-slate-800">
                        {hospital.updated_at
                            ? new Date(hospital.updated_at).toLocaleDateString()
                            : "-"}
                    </p>
                </div>

            </div>
        </div>


        {/* Location Information */}
        <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-md">

            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700 transition-transform duration-300 group-hover:scale-110">
                    📍
                </div>

                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Location Information
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                        Registered hospital address and geographical details
                    </p>
                </div>

            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Country</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.country || "-"}</p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">State</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.state || "-"}</p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">District</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.district || "-"}</p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">City</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.city || "-"}</p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Postal Code</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.postal_code || "-"}</p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Address Line 1</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.address_line_1 || "-"}</p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Address Line 2</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.address_line_2 || "-"}</p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Latitude</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.latitude ?? "-"}</p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Longitude</p>
                    <p className="mt-2 font-semibold text-slate-800">{location?.longitude ?? "-"}</p>
                </div>

            </div>
        </div>


        {/* Official Contact Information */}
        <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-200 hover:shadow-md">

            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-700 transition-transform duration-300 group-hover:scale-110">
                    ✉️
                </div>

                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Official Contact Information
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                        Official communication channels
                    </p>
                </div>

            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Official Email
                    </p>
                    <p className="mt-2 break-all font-semibold text-slate-800">
                        {contactInfo?.official_email || "-"}
                    </p>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Official Phone
                    </p>
                    <p className="mt-2 font-semibold text-slate-800">
                        {contactInfo?.official_phone || "-"}
                    </p>
                </div>

            </div>
        </div>


        <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-amber-200 hover:shadow-md">

            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-xl text-amber-700 transition-transform duration-300 group-hover:scale-110">
                    👤
                </div>

                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Contact Person
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                        Primary institutional contact
                    </p>
                </div>

            </div>

            {contactPerson ? (

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Full Name</p>
                        <p className="mt-2 font-semibold text-slate-800">{contactPerson.full_name}</p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Designation</p>
                        <p className="mt-2 font-semibold text-slate-800">{contactPerson.designation}</p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Email</p>
                        <p className="mt-2 break-all font-semibold text-slate-800">{contactPerson.email}</p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Phone</p>
                        <p className="mt-2 font-semibold text-slate-800">{contactPerson.phone}</p>
                    </div>

                </div>

            ) : (

                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center">
                    <p className="text-sm font-medium text-slate-500">
                        No contact person registered.
                    </p>
                </div>

            )}

        </div>


        <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-200 hover:shadow-md">

            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-xl text-teal-700 transition-transform duration-300 group-hover:scale-110">
                    🩺
                </div>

                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Transplant Coordinator
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                        Hospital coordinator and account information
                    </p>
                </div>

            </div>

            {coordinator ? (

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Coordinator Name</p>
                        <p className="mt-2 font-semibold text-slate-800">{coordinator.name || "-"}</p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Email</p>
                        <p className="mt-2 break-all font-semibold text-slate-800">{coordinator.email || "-"}</p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Phone</p>
                        <p className="mt-2 font-semibold text-slate-800">{coordinator.phone || "-"}</p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Account Status</p>
                        <p className="mt-2 font-semibold text-slate-800">{coordinator.account_status || "-"}</p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Invitation Status</p>
                        <p className="mt-2 font-semibold text-slate-800">{coordinator.invitation_status || "-"}</p>
                    </div>

                </div>

            ) : (

                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center">
                    <p className="text-sm font-medium text-slate-500">
                        No coordinator assigned to this hospital.
                    </p>
                </div>

            )}

        </div>

    </div>
);

};

export default HospitalDetailsPage;
