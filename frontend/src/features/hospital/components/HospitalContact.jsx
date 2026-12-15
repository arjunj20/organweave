
const HospitalContact = ({ formData, onChange }) => {

    const handleChange = (event) => {
        const { name, value } = event.target;
        onChange(name, value);
    };

    const inputClass =
        "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            {/* Section Heading */}
            <div className="mb-6 flex items-center gap-3">

                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">
                    3
                </div>

                <div>
                    <h2 className="text-sm font-semibold text-slate-800">
                        Official Communication & Point of Contact
                    </h2>

                    <p className="text-xs text-slate-500">
                        Administrative directory records (coordinator onboarding occurs later)
                    </p>
                </div>

            </div>

            {/* Official Communication */}
            <div className="mb-7 grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        Official Contact Email <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="email"
                        name="official_email"
                        value={formData.official_email}
                        onChange={handleChange}
                        placeholder="e.g., administration@hospital.org"
                        className={inputClass}
                    />

                    <p className="mt-2 text-[11px] text-slate-500">
                        Used for official institutional communications.
                    </p>
                </div>

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        Official Contact Phone <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="tel"
                        name="official_phone"
                        value={formData.official_phone}
                        onChange={handleChange}
                        placeholder="e.g., +91 485 272 1000"
                        className={inputClass}
                    />

                    <p className="mt-2 text-[11px] text-slate-500">
                        Direct switchboard or administration desk line.
                    </p>
                </div>

            </div>

            {/* Additional Contact Person Heading */}
            <div className="mb-5 flex items-center gap-2">
                <span className="text-teal-700">♙</span>

                <h3 className="text-sm font-semibold text-slate-800">
                    Additional Contact Person
                </h3>

                <span className="text-xs text-slate-400">
                    (Optional)
                </span>
            </div>

            {/* Contact Person Details */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        placeholder="e.g., Dr. Ananya"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        Designation
                    </label>

                    <input
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        placeholder="e.g., Medical Superintendent"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g., ananya.admin@hospital.org"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        Phone
                    </label>

                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g., +91 98470 12345"
                        className={inputClass}
                    />
                </div>

            </div>

            {/* Information Note */}
            <p className="mt-6 text-[11px] leading-5 text-slate-500">
                All additional contact-person fields are optional when left
                completely blank. If any details are entered, all four fields
                must be completed. A coordinator account is not created from
                these details.
            </p>

        </div>
    );
};

export default HospitalContact;
