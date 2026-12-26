
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import HospitalInformation from "../components/HospitalInformation";
import HospitalLocation from "../components/HospitalLocation";
import HospitalContact from "../components/HospitalContact";

import {
    getHospitalById,
    updateHospital
} from "../services/HospitalServices";


const EditHospitalPage = () => {

    const navigate = useNavigate();
    const { hospitalId } = useParams();

    const [formData, setFormData] = useState({
        official_name: "",
        registration_id: "",
        status: "ACTIVE",

        country: "India",
        state: "",
        district: "",
        city: "",
        postal_code: "",
        address_line_1: "",
        address_line_2: "",
        latitude: "",
        longitude: "",

        official_email: "",
        official_phone: "",

        full_name: "",
        designation: "",
        email: "",
        phone: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);


    useEffect(() => {

        const fetchHospital = async () => {

            try {

                const hospital = await getHospitalById(hospitalId);

                setFormData({

                    official_name: hospital.official_name,
                    registration_id: hospital.registration_id,
                    status: hospital.status,

                    country: hospital.location.country,
                    state: hospital.location.state,
                    district: hospital.location.district,
                    city: hospital.location.city,
                    postal_code: hospital.location.postal_code,
                    address_line_1: hospital.location.address_line_1,
                    address_line_2: hospital.location.address_line_2 || "",

                    latitude: hospital.location.latitude,
                    longitude: hospital.location.longitude,

                    official_email: hospital.contact_info.official_email,
                    official_phone: hospital.contact_info.official_phone,

                    full_name: hospital.contact_person?.full_name || "",
                    designation: hospital.contact_person?.designation || "",
                    email: hospital.contact_person?.email || "",
                    phone: hospital.contact_person?.phone || "",

                });

            } catch (error) {

                console.log(error);
                setError("Unable to load hospital details.");

            } finally {

                setLoading(false);

            }

        };

        fetchHospital();

    }, [hospitalId]);


    // Update form fields
    const handleChange = (name, value) => {
    setFormData((previousData) => ({
        ...previousData,
        [name]: value,
    }));
};


    // Submit updated hospital
    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");

        const payload = {

            official_name: formData.official_name,
            registration_id: formData.registration_id,
            status: formData.status,

            location: {
                country: formData.country,
                state: formData.state,
                district: formData.district,
                city: formData.city,
                postal_code: formData.postal_code,
                address_line_1: formData.address_line_1,
                address_line_2: formData.address_line_2,
                latitude: Number(formData.latitude),
                longitude: Number(formData.longitude),
            },

            contact_info: {
                official_email: formData.official_email,
                official_phone: formData.official_phone,
            },

            contact_person: null,

        };

        if (
            formData.full_name &&
            formData.designation &&
            formData.email &&
            formData.phone
        ) {

            payload.contact_person = {
                full_name: formData.full_name,
                designation: formData.designation,
                email: formData.email,
                phone: formData.phone,
            };

        }

        try {

            setSaving(true);

            await updateHospital(hospitalId, payload);

            navigate("/admin/hospitals");

        } catch (error) {

            console.log(error);
            setError("Unable to update hospital. Please try again.");

        } finally {

            setSaving(false);

        }

    };


    if (loading) {

        return <p className="p-6 text-slate-500">Loading hospital details...</p>;

    }


    return (

        <div className="mx-auto max-w-6xl space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Edit Hospital
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Update hospital information and contact details.
                </p>
            </div>


            {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </p>
            )}


            {success && (
                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                    Hospital updated successfully.
                </p>
            )}


            <form onSubmit={handleSubmit} className="space-y-6">

                <HospitalInformation
                    formData={formData}
                    onChange={handleChange}
                />


                <section className="rounded-xl border border-slate-200 bg-white p-5">

                    <h2 className="mb-3 text-sm font-semibold text-slate-800">
                        Hospital Status
                    </h2>

                    <select
                        value={formData.status}
                        onChange={(event) =>
                            handleChange("status", event.target.value)
                        }
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                        <option value="ACTIVE">Active</option>
                        <option value="INACTIVE">Inactive</option>
                    </select>

                </section>


                <HospitalLocation
                    formData={formData}
                    onChange={handleChange}
                />


                <HospitalContact
                    formData={formData}
                    onChange={handleChange}
                />


                <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">

                    <button
                        type="button"
                        onClick={() => navigate("/admin/hospitals")}
                        className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={saving || success}
                        className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                </div>

            </form>

        </div>

    );

};

export default EditHospitalPage;
