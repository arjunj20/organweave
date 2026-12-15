
const HospitalInformation = ({ formData, onChange }) => {

    const handleChange = (event) => {
        const { name, value } = event.target;
        onChange(name, value);
    };

    const inputClass =
        "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            {/* Section Heading */}
            <div className="mb-6 flex items-center justify-between">

                <div className="flex items-center gap-3">

                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">
                        1
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold text-slate-800">
                            Institutional Identification
                        </h2>

                        <p className="text-xs text-slate-500">
                            Official facility credentials under clinical registries
                        </p>
                    </div>

                </div>

                <span className="text-[10px] font-semibold tracking-wider text-slate-400">
                    REQUIRED FIELDS
                </span>

            </div>

            {/* Hospital Name */}
            <div className="mb-5">

                <label className="mb-2 block text-xs font-medium text-slate-700">
                    Official Hospital Name <span className="text-red-500">*</span>
                </label>

                <input
                    type="text"
                    name="official_name"
                    value={formData.official_name}
                    onChange={handleChange}
                    placeholder="e.g., Malabar Care Hospital"
                    className={inputClass}
                />

            </div>

            {/* Hospital Registration ID */}
            <div>

                <label className="mb-2 block text-xs font-medium text-slate-700">
                    Hospital Registration ID <span className="text-red-500">*</span>
                </label>

                <input
                    type="text"
                    name="registration_id"
                    value={formData.registration_id}
                    onChange={handleChange}
                    placeholder="E.g., REG-KL-2024-8841"
                    className={inputClass}
                />

                <p className="mt-2 text-[11px] text-slate-500">
                    ⓘ Refers to the hospital's external official clinical or government establishment registration identifier, where applicable.
                </p>

            </div>

        </div>
    );
};

export default HospitalInformation;
