
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import HospitalInformation from "../components/HospitalInformation";
import HospitalLocation from "../components/HospitalLocation";
import HospitalContact from "../components/HospitalContact";
import { registerHospital } from "../services/HospitalServices";

const RegisterHospitalPage = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        // Hospital Information
        official_name: "",
        registration_id: "",

        // Coordinator Invitation
        coordinator_email: "",

        // Hospital Location
        country: "India",
        state: "",
        district: "",
        city: "",
        postal_code: "",
        address_line_1: "",
        address_line_2: "",
        latitude: "",
        longitude: "",

        // Official Contact Information
        official_email: "",
        official_phone: "",

        // Additional Contact Person (Optional)
        full_name: "",
        designation: "",
        email: "",
        phone: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [successData, setSuccessData] = useState(null);

    // Common handler for updating form fields
    const handleChange = (name, value) => {
        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        setError("");
    };

    // Validate the form before submitting
    const validateForm = () => {
        const requiredFields = [
            "official_name",
            "registration_id",
            "coordinator_email",
            "country",
            "state",
            "district",
            "city",
            "postal_code",
            "address_line_1",
            "latitude",
            "longitude",
            "official_email",
            "official_phone",
        ];

        for (const field of requiredFields) {
            if (!String(formData[field] ?? "").trim()) {
                return `Please complete the ${field.replaceAll("_", " ")} field.`;
            }
        }

        // Validate coordinator email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(formData.coordinator_email.trim())) {
            return "Please enter a valid coordinator email address.";
        }

        const latitude = Number(formData.latitude);
        const longitude = Number(formData.longitude);

        if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
            return "Please enter a valid latitude between -90 and 90.";
        }

        if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
            return "Please enter a valid longitude between -180 and 180.";
        }

        // Validate optional contact person
        const contactFields = [
            "full_name",
            "designation",
            "email",
            "phone",
        ];

        const hasAnyContactPersonValue = contactFields.some(
            (field) => formData[field].trim() !== ""
        );

        const hasAllContactPersonValues = contactFields.every(
            (field) => formData[field].trim() !== ""
        );

        if (hasAnyContactPersonValue && !hasAllContactPersonValues) {
            return "Please complete all four additional contact person fields, or leave all four blank.";
        }

        return null;
    };

    // Build the nested payload expected by the backend
    const buildPayload = () => {
        const payload = {
            official_name: formData.official_name.trim(),
            registration_id: formData.registration_id.trim(),

            // Coordinator invitation email
            coordinator_email: formData.coordinator_email.trim(),

            location: {
                country: formData.country.trim(),
                state: formData.state.trim(),
                district: formData.district.trim(),
                city: formData.city.trim(),
                postal_code: formData.postal_code.trim(),
                address_line_1: formData.address_line_1.trim(),
                address_line_2: formData.address_line_2.trim(),
                latitude: Number(formData.latitude).toFixed(6),
                longitude: Number(formData.longitude).toFixed(6),
            },

            contact_info: {
                official_email: formData.official_email.trim(),
                official_phone: formData.official_phone.trim(),
            },
        };

        const contactFields = [
            "full_name",
            "designation",
            "email",
            "phone",
        ];

        const hasContactPerson = contactFields.every(
            (field) => formData[field].trim() !== ""
        );

        if (hasContactPerson) {
            payload.contact_person = {
                full_name: formData.full_name.trim(),
                designation: formData.designation.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
            };
        }

        return payload;
    };

    // Submit hospital registration
    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccessData(null);

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setLoading(true);

            const payload = buildPayload();

            const response = await registerHospital(payload);

            // Supports both Axios response and response.data formats
            const result = response?.data ?? response;

            setSuccessData(result);

        } catch (err) {
            const responseData = err.response?.data;

            if (responseData && typeof responseData === "object") {
                const messages = Object.entries(responseData)
                    .map(([field, value]) => {
                        const message = Array.isArray(value)
                            ? value.join(", ")
                            : typeof value === "string"
                                ? value
                                : JSON.stringify(value);

                        return `${field}: ${message}`;
                    });

                setError(messages.join(" | "));
            } else {
                setError(
                    "Unable to register the hospital. Please try again."
                );
            }

            console.error("Hospital registration error:", err);

        } finally {
            setLoading(false);
        }
    };

    const registeredHospital = successData?.hospital ?? successData;

    return (
        <div className="mx-auto max-w-6xl space-y-6">

            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <div className="mb-2 text-xs text-slate-500">
                        Workspace
                        <span className="mx-2">›</span>
                        Hospital Management
                        <span className="mx-2">›</span>
                        <span className="font-medium text-teal-700">
                            Register Hospital
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold text-slate-800">
                        Register Hospital
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Register a hospital and invite its transplant coordinator.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/admin/hospitals")}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                    ← Back to Hospitals
                </button>

            </div>

            {/* Hospital Code Notice */}
            <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    ℹ
                </div>

                <div>
                    <h2 className="text-sm font-semibold text-slate-800">
                        Hospital Code Notice
                    </h2>

                    <p className="mt-1 text-xs leading-5 text-slate-600">
                        Hospital Code is generated automatically by OrganWeave
                        after successful registration. It is separate from
                        the official hospital registration ID.
                    </p>
                </div>

            </div>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                    {error}
                </div>
            )}

            {/* Success Message */}
            {successData && (
                <div
                    role="status"
                    className="rounded-xl border border-green-200 bg-green-50 p-5"
                >
                    <h2 className="font-semibold text-green-800">
                        Hospital registered successfully!
                    </h2>

                    <p className="mt-2 text-sm text-green-700">
                        Hospital Code:{" "}
                        <span className="font-semibold">
                            {registeredHospital?.hospital_code}
                        </span>
                    </p>

                    <p className="mt-2 text-sm text-green-700">
                        Coordinator invitation created for:{" "}
                        <span className="font-semibold">
                            {formData.coordinator_email}
                        </span>
                    </p>

                    <p className="mt-1 text-xs text-green-700">
                        The invitation email will be sent after the
                        registration transaction is committed.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/admin/hospitals")}
                        className="mt-4 rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800"
                    >
                        Go to Hospital Management
                    </button>
                </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-6">

                <HospitalInformation
                    formData={formData}
                    onChange={handleChange}
                />

                {/* Coordinator Invitation */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="mb-4">
                        <h2 className="text-base font-semibold text-slate-800">
                            Coordinator Invitation
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Enter the email address of the hospital's
                            Transplant Coordinator. An invitation will be
                            sent automatically after hospital registration.
                        </p>
                    </div>

                    <div className="max-w-xl">
                        <label
                            htmlFor="coordinator_email"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Coordinator Email Address
                            <span className="text-red-500"> *</span>
                        </label>

                        <input
                            id="coordinator_email"
                            type="email"
                            name="coordinator_email"
                            value={formData.coordinator_email}
                            onChange={(event) =>
                                handleChange(
                                    "coordinator_email",
                                    event.target.value
                                )
                            }
                            placeholder="coordinator@hospital.com"
                            required
                            disabled={loading || !!successData}
                            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 disabled:bg-slate-100"
                        />

                        <p className="mt-2 text-xs text-slate-500">
                            The coordinator will use this email address
                            to complete their registration.
                        </p>
                    </div>

                </section>

                <HospitalLocation
                    formData={formData}
                    onChange={handleChange}
                />

                <HospitalContact
                    formData={formData}
                    onChange={handleChange}
                />

                {/* Form Actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">

                    <button
                        type="button"
                        onClick={() => navigate("/admin/hospitals")}
                        disabled={loading}
                        className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading || !!successData}
                        className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Registering..." : "Register Hospital"}
                    </button>

                </div>

            </form>

        </div>
    );
};

export default RegisterHospitalPage;
