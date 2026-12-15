
import { useEffect, useState } from "react";

import {
    MapContainer,
    TileLayer,
    useMap,
    useMapEvents,
    CircleMarker,
    Popup,
} from "react-leaflet";


// Moves the map when a location is selected
const MapController = ({ selectedPosition }) => {

    const map = useMap();

    useEffect(() => {

        if (selectedPosition) {

            map.flyTo(
                [
                    selectedPosition.latitude,
                    selectedPosition.longitude,
                ],
                15
            );

        }

    }, [selectedPosition, map]);

    return null;
};


// Handles clicks on the map
const MapClickHandler = ({ onLocationSelect }) => {

    useMapEvents({

        click(event) {

            const latitude = event.latlng.lat;
            const longitude = event.latlng.lng;

            onLocationSelect(latitude, longitude);

        },

    });

    return null;
};


// Search for a hospital or location
const LocationSearch = ({ onLocationSelect }) => {

    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const searchLocation = async (event) => {

        event.preventDefault();

        if (!query.trim()) {
            return;
        }

        setLoading(true);
        setError("");
        setResults([]);

        try {

            const params = new URLSearchParams({
                q: query,
                format: "jsonv2",
                addressdetails: "1",
                limit: "5",
            });

            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?${params}`
            );

            if (!response.ok) {
                throw new Error("Unable to search locations.");
            }

            const data = await response.json();

            if (data.length === 0) {

                setError("No locations found.");

            } else {

                setResults(data);

            }

        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }

    };


    // Select a location from search results
    const selectResult = (result) => {

        const latitude = Number(result.lat);
        const longitude = Number(result.lon);

        onLocationSelect(
            latitude,
            longitude,
            result.address
        );

        setQuery(result.display_name);
        setResults([]);

    };


    return (

        <div className="absolute left-3 right-3 top-3 z-[1000] sm:left-4 sm:right-auto sm:w-96">

            <form
                onSubmit={searchLocation}
                className="flex overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg"
            >

                <input
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search hospital, city or address..."
                    className="min-w-0 flex-1 px-3 py-3 text-sm outline-none"
                />

                <button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="bg-teal-700 px-4 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-50"
                >
                    {loading ? "Searching..." : "Search"}
                </button>

            </form>


            {error && (

                <p className="mt-2 rounded-lg bg-white p-3 text-xs text-red-600 shadow">
                    {error}
                </p>

            )}


            {results.length > 0 && (

                <div className="mt-2 max-h-64 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">

                    {results.map((result) => (

                        <button
                            type="button"
                            key={result.place_id}
                            onClick={() => selectResult(result)}
                            className="block w-full border-b border-slate-100 px-4 py-3 text-left text-xs text-slate-700 hover:bg-teal-50"
                        >
                            {result.display_name}
                        </button>

                    ))}

                </div>

            )}

        </div>

    );

};


// Main map component
const LocationMap = ({
    selectedPosition,
    onLocationSelect,
}) => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    // Get address details using latitude and longitude
    const getAddress = async (latitude, longitude) => {

        try {

            const params = new URLSearchParams({
                lat: String(latitude),
                lon: String(longitude),
                format: "jsonv2",
                addressdetails: "1",
            });

            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?${params}`
            );

            if (!response.ok) {
                throw new Error("Address lookup failed.");
            }

            const data = await response.json();

            return data.address || {};

        } catch (error) {

            setError(error.message);

            return {};

        }

    };


    // Called when a user clicks the map or selects a search result
    const handleLocationSelect = async (
        latitude,
        longitude,
        searchAddress = null
    ) => {

        setLoading(true);
        setError("");

        let address = searchAddress;

        // If search did not provide an address, retrieve it
        if (!address) {

            address = await getAddress(latitude, longitude);

        }

        // Send coordinates and address to the parent component
        onLocationSelect({
            latitude: latitude,
            longitude: longitude,
            address: address,
        });

        setLoading(false);

    };


    const defaultPosition = [10.8505, 76.2711];

    const mapCenter = selectedPosition
        ? [
            selectedPosition.latitude,
            selectedPosition.longitude,
        ]
        : defaultPosition;


    return (

        <div className="relative h-full w-full">

            <MapContainer
                center={mapCenter}
                zoom={7}
                scrollWheelZoom={true}
                className="h-full w-full rounded-lg"
            >

                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />


                <LocationSearch
                    onLocationSelect={handleLocationSelect}
                />


                <MapClickHandler
                    onLocationSelect={handleLocationSelect}
                />


                <MapController
                    selectedPosition={selectedPosition}
                />


                {selectedPosition && (

                    <CircleMarker
                        center={[
                            selectedPosition.latitude,
                            selectedPosition.longitude,
                        ]}
                        radius={9}
                        pathOptions={{
                            color: "#0f766e",
                            fillColor: "#14b8a6",
                            fillOpacity: 1,
                        }}
                    >

                        <Popup>
                            Selected Hospital Location
                        </Popup>

                    </CircleMarker>

                )}

            </MapContainer>


            {loading && (

                <div className="absolute bottom-3 left-3 z-[1000] rounded-lg bg-white px-3 py-2 text-xs text-slate-700 shadow">
                    Retrieving address...
                </div>

            )}


            {error && (

                <div className="absolute bottom-3 left-3 z-[1000] rounded-lg bg-white p-3 text-xs text-red-600 shadow">
                    {error}
                </div>

            )}

        </div>

    );

};


export default LocationMap;
