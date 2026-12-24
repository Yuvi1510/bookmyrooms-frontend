import {useState, useRef} from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useNavigate } from "react-router";
import { Crosshair } from 'lucide-react';
import { toast } from "react-toastify";
import {useSelector, useDispatch} from 'react-redux';
import { updateLocation } from "../../../js/slices/listingSlice";
import useListingStepNavigation from "./useListingStepNavigation";


// child component to handle map events and update marker position
 const LocationMarker = ({position, onLocationChange}) => {
    useMapEvents({
        click(e) {
            onLocationChange(e.latlng.lat, e.latlng.lng);
        }
    });

    return position ? (
        <Marker position={position} draggable={true} eventHandlers={{
            dragend: (e) => {
                const { lat, lng } = e.target.getLatLng();
                onLocationChange(lat, lng);
            },
        }} />
    ):null;
 };

// main component
const Location = () => {

  const dispatch = useDispatch();

const locationFromStore = [useSelector((state) => state.listing.newListing.location.latitude), useSelector((state) => state.listing.newListing.location.longitude)];

 const DEFAULT_CENTER = [ 28.2096, 83.9856]; // Pokhara coordinates [lat, lng]
 const DEFAULT_ZOOM = 12;

const navigate = useNavigate();
const [position, setPosition] = useState(locationFromStore[0] !== null && locationFromStore[1] !== null ? [locationFromStore[0], locationFromStore[1]] : DEFAULT_CENTER);
const [locating, setLocating] = useState(false);
const [coords, setCoords] = useState({lat: locationFromStore[0], lng: locationFromStore[1]});
const mapRef = useRef(null);

const handleLocationChange = ((lat,lng) => {
    setPosition([lat, lng]);
    setCoords({lat, lng});
});

const handleNext = () => {
        // Navigate to the next step in the listing process
        if(!coords){
            toast.error("Please select a loaction first",{
        position: "top-right",
        autoClose: 3000,
      })
      return;
        }

        dispatch(updateLocation({latitude: coords.lat, longitude: coords.lng}));
        navigate("/host/listings/new/stand-out");
    }

useListingStepNavigation(handleNext);

     const handleUseMyLocation = () => {
        if (!navigator.geolocation) {
            toast.error('Geolocation is not supported by your browser');
            return;
        }

        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                handleLocationChange(latitude, longitude);
                mapRef.current?.flyTo([latitude, longitude], 16);
                setLocating(false);
            },
            (err) => {
                toast.error('Could not get your location: ' + err.message);
                setLocating(false);
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

  return (
    <div className="host-form-page">
      <div className="host-form-content max-w-4xl">
        <div className="host-form-card">
        <div className="flex flex-col items-center text-center">
            <span className="host-form-eyebrow">Location</span>
            <h1 className="host-form-heading mt-2">
              Is the pin in the right location?
            </h1>
            <p className="host-form-copy">
              If not, drag the pin to the correct location or use your current location.
            </p>
        <button
                    type="button"
                    onClick={handleUseMyLocation}
                    disabled={locating}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-(--line) px-4 py-2 text-sm font-medium transition hover:bg-(--subtle-bg) disabled:opacity-50"
                >
                    <Crosshair className="w-4 h-4" />
                    {locating ? 'Locating...' : 'Use my location'}
                </button>
          <p className="mt-3 text-xs text-gray-500">
            {position && `Coordinates: ${position[0]}, ${position[1]}`}
          </p>
        </div>
        <div className="location-map mt-6 overflow-hidden rounded-2xl border border-(--line)">
          <MapContainer
            ref={mapRef}
            center={DEFAULT_CENTER}
            zoom={DEFAULT_ZOOM}
            style={{ width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
             <LocationMarker
                    position={position}
                    onLocationChange={handleLocationChange}
                />
          </MapContainer>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
