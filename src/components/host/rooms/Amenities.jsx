import { getAmmenitiesIcon } from "../../../js/utils/ammenitiesIcon";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom"; // Fixed import
import { toast } from 'react-toastify';
import { useSelector, useDispatch } from 'react-redux';
import { setAmenities } from "../../../js/slices/roomSlice";

const Amenities = () => {
    const { propertyId } = useParams();
    const dispatch = useDispatch();
    const selectedAmenitiesFromStore = useSelector((state) => state.room.newRoom.amenities);
    const [selectedAmenities, setselectedAmenities] = useState(selectedAmenitiesFromStore || []);
    const navigate = useNavigate();

    const ammenities = [
        "Wifi",
        "TV",
        "Air Conditioning",
        "Kitchen",
        "Washer",
        "Dryer",
        "Free Parking",
        "Pool",
        "Hot Tub",
        "Gym"
    ]

    const handleAmmenityClick = (ammenity) => {
        if (selectedAmenities.includes(ammenity)) {
            setselectedAmenities(selectedAmenities.filter(item => item !== ammenity));
        } else {
            setselectedAmenities([...selectedAmenities, ammenity]);
        }
    };

    const handleNext = (propertyId) => {
        if (selectedAmenities.length === 0) {
            toast.error("Please select at least one amenity before proceeding.", {
                position: "top-right",
                autoClose: 3000,
            });
            return;
        }
        dispatch(setAmenities(selectedAmenities));
        navigate(`/host/listings/${propertyId}/rooms/new/floor-plan`);
    }

    return (
        <div className="host-form-page px-1">
            <div className="host-form-content">
            <div className="host-form-card">
            <div className="mb-7 text-center">
                <span className="host-form-eyebrow">Room details</span>
                <h1 className="host-form-heading mt-2">Tell your guests about the amenities you offer</h1>
                <p className="host-form-copy">Select all the amenities available in this room.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {ammenities.map((ammenity, index) => {
                    const IconComponent = getAmmenitiesIcon(ammenity);
                    const isSelected = selectedAmenities.includes(ammenity);
                    
                    return (
                        <button
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => { handleAmmenityClick(ammenity) }}
                            className={`host-form-option flex min-h-28 flex-col items-center justify-center gap-2 p-3 text-center sm:min-h-32 sm:p-4
                                ${isSelected 
                                    ? 'bg-(--light-gray) border-(--dark-pink)' 
                                    : ''
                                }`}
                            key={index}
                        >
                            {IconComponent && <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-(--ink)" />}
                            <span className="text-sm md:text-base font-medium text-(--ink)">{ammenity}</span>
                        </button>
                    );
                })}
            </div>
            
            <div className="mt-7 flex justify-end">
                <button
                    onClick={() => handleNext(propertyId)}
                    className="host-form-button"
                >
                    Next
                </button>
            </div>
            </div>
            </div>
        </div>
    )
}

export default Amenities;