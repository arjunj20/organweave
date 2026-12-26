
import { useState, useEffect } from "react";
import LocationMap from "./LocationMap";

const HospitalLocation = ({ formData, onChange }) => {
    const [mapOpen, setMapOpen] = useState(false);
    const [selectedPosition, setSelectedPosition] = useState(null);


    const handleAddressChange = (event) => {
        const { name, value } = event.target;
        onChange(name, value);
    };

    const openMap = () => {
        if (formData.latitude && formData.longitude) {
            setSelectedPosition((previousPosition) => ({
                latitude: Number(formData.latitude),
                longitude: Number(formData.longitude),
                address: previousPosition?.address || {},
            }));
        } else {
            setSelectedPosition(null);
        }

        setMapOpen(true);
    };

    const confirmLocation = () => {
        if (!selectedPosition) {
            return;
        }

        const mapAddress = selectedPosition.address || {};

        const updatedAddress = {
            country: mapAddress.country || formData.country || "India",

            state: mapAddress.state || formData.state,

            district:
                mapAddress.state_district ||
                mapAddress.county ||
                formData.district,

            city:
                mapAddress.city ||
                mapAddress.town ||
                mapAddress.village ||
                mapAddress.municipality ||
                formData.city,

            postal_code:
                mapAddress.postcode || formData.postal_code,

            address_line_1:
                [
                    mapAddress.house_number,
                    mapAddress.road,
                ]
                    .filter(Boolean)
                    .join(" ") || formData.address_line_1,

            address_line_2:
                [
                    mapAddress.neighbourhood,
                    mapAddress.suburb,
                ]
                    .filter(Boolean)
                    .join(", ") || formData.address_line_2,
        };

        onChange("latitude", selectedPosition.latitude.toFixed(6));
        onChange("longitude", selectedPosition.longitude.toFixed(6));

        Object.entries(updatedAddress).forEach(([name, value]) => {
            onChange(name, value);
        });

        setMapOpen(false);
    };

    useEffect(() => {

    if (formData.latitude && formData.longitude) {

        setSelectedPosition((previousPosition) => ({
            latitude: Number(formData.latitude),
            longitude: Number(formData.longitude),
            address: previousPosition?.address || {},
        }));

    } else {

        setSelectedPosition(null);

    }

}, [formData.latitude, formData.longitude]);

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            {/* Section Heading */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-3">

                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">
                        2
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold text-slate-800">
                            Location & Facility Address
                        </h2>

                        <p className="text-xs text-slate-500">
                            Physical jurisdiction for organ logistics and transport routing
                        </p>
                    </div>

                </div>

                <button
                    type="button"
                    onClick={openMap}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-teal-700 transition hover:bg-teal-50"
                >
                    📍 Pin on Map
                </button>

            </div>

            {/* Country, State and District */}
            <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-3">

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        Country *
                    </label>

                    <select
                        name="country"
                        value={formData.country}
                        onChange={handleAddressChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    >
                        <option value="India">India</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        State *
                    </label>

                    <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleAddressChange}
                        placeholder="e.g., Kerala"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        District *
                    </label>

                    <input
                        type="text"
                        name="district"
                        value={formData.district}
                        onChange={handleAddressChange}
                        placeholder="e.g., Kozhikode"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                </div>

            </div>

            {/* City and Postal Code */}
            <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-3">

                <div className="md:col-span-2">
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        City *
                    </label>

                    <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleAddressChange}
                        placeholder="e.g., Kozhikode"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-700">
                        Postal PIN Code *
                    </label>

                    <input
                        type="text"
                        name="postal_code"
                        value={formData.postal_code}
                        onChange={handleAddressChange}
                        placeholder="e.g., 673020"
                        maxLength={10}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                </div>

            </div>

            {/* Address Line 1 */}
            <div className="mb-5">

                <label className="mb-2 block text-xs font-medium text-slate-700">
                    Address Line 1 *
                </label>

                <input
                    type="text"
                    name="address_line_1"
                    value={formData.address_line_1}
                    onChange={handleAddressChange}
                    placeholder="e.g., Near Civil Station, Wayanad Road"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />

            </div>

            {/* Address Line 2 */}
            <div>

                <label className="mb-2 block text-xs font-medium text-slate-700">
                    Address Line 2 (Optional)
                </label>

                <input
                    type="text"
                    name="address_line_2"
                    value={formData.address_line_2}
                    onChange={handleAddressChange}
                    placeholder="e.g., Opposite Medical College Campus"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />

            </div>

            {/* Selected Coordinates */}
            {formData.latitude && formData.longitude && (
                <div className="mt-5 rounded-lg border border-teal-100 bg-teal-50 p-4">

                    <p className="text-sm font-semibold text-teal-800">
                        📍 Hospital Location Selected
                    </p>

                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">

                        <div>
                            <p className="text-xs text-slate-500">
                                Latitude
                            </p>

                            <p className="text-sm font-medium text-slate-800">
                                {formData.latitude}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">
                                Longitude
                            </p>

                            <p className="text-sm font-medium text-slate-800">
                                {formData.longitude}
                            </p>
                        </div>

                    </div>

                </div>
            )}

            {/* Map Modal */}
            {mapOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

                    <div className="w-full max-w-4xl rounded-xl bg-white p-5 shadow-xl">

                        <div className="mb-4 flex items-center justify-between">

                            <div>
                                <h2 className="text-lg font-semibold text-slate-800">
                                    Select Hospital Location
                                </h2>

                                <p className="mt-1 text-xs text-slate-500">
                                    Search for a location or click on the map.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setMapOpen(false)}
                                className="rounded-lg px-3 py-1 text-xl text-slate-500 hover:bg-slate-100"
                            >
                                ×
                            </button>

                        </div>

                        {/* Map */}
                        <div className="h-[400px] overflow-hidden rounded-lg border border-slate-200">

                            <LocationMap
                                selectedPosition={selectedPosition}
                                onLocationSelect={setSelectedPosition}
                            />

                        </div>

                        {/* Selected Coordinates */}
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                            <div className="rounded-lg bg-slate-50 p-3">

                                <p className="text-xs text-slate-500">
                                    Latitude
                                </p>

                                <p className="mt-1 text-sm font-semibold text-slate-800">
                                    {selectedPosition
                                        ? selectedPosition.latitude.toFixed(6)
                                        : "Not selected"}
                                </p>

                            </div>

                            <div className="rounded-lg bg-slate-50 p-3">

                                <p className="text-xs text-slate-500">
                                    Longitude
                                </p>

                                <p className="mt-1 text-sm font-semibold text-slate-800">
                                    {selectedPosition
                                        ? selectedPosition.longitude.toFixed(6)
                                        : "Not selected"}
                                </p>

                            </div>

                        </div>

                        {/* Modal Buttons */}
                        <div className="mt-5 flex justify-end gap-3">

                            <button
                                type="button"
                                onClick={() => setMapOpen(false)}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={!selectedPosition}
                                onClick={confirmLocation}
                                className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Confirm Location
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
};

export default HospitalLocation;
