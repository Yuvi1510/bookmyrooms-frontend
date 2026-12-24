import { useState } from 'react';
import { BedDouble } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "react-router";
import {useSelector, useDispatch} from "react-redux";
import {setBasicInfo} from "../../../js/slices/roomSlice";

const AddRoom = () => {
    const {propertyId} = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();


    // 1. Setup state for the form
    const [formData, setFormData] = useState({
        roomNumber: useSelector((state) => state.room.newRoom.roomNumber) || '',
        areaInSqFt: useSelector((state) => state.room.newRoom.areaInSqFt) || '',
        roomType: useSelector((state) => state.room.newRoom.roomType) || 'BASIC', // Default selection
    });

    // room types and basix descriptions
    const roomTypes = [
        { id: 'BASIC', label: 'Basic', desc: 'Essential amenities, budget friendly.' },
        { id: 'STANDARD', label: 'Standard', desc: 'Comfortable stay with extra space.' },
        { id: 'PREMIUM', label: 'Premium', desc: 'Luxury experience, top-tier amenities.' },
    ];

    // 2. Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // 3. Handle next
    const handleNext = (propertyId) => {
        dispatch(setBasicInfo(formData)); // Save to Redux store
        navigate(`/host/listings/${propertyId}/rooms/new/amenities`);

    }

    return (
        <div className="host-form-page px-1">
        <div className="host-form-content max-w-2xl">
        <div className="host-form-card">
            
            <div className="mb-7">
                <span className="host-form-eyebrow">Room details</span>
                <h1 className="host-form-heading mt-2">Add a new room</h1>
                <p className="host-form-copy">Create a bookable room for this property.</p>
            </div>

            {/* Form Body */}
            <div className="space-y-6">
                
                {/* Room Number & Area Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <label htmlFor="room-number" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                             Room Number
                        </label>
                        <input
                            id="room-number"
                            type="text"
                            name="roomNumber"
                            value={formData.roomNumber}
                            onChange={handleChange}
                            placeholder="e.g. 101"
                            className="host-form-control"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="room-area" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                             Area (sq ft)
                        </label>
                        <input
                            id="room-area"
                            type="number"
                            name="areaInSqFt"
                            value={formData.areaInSqFt}
                            onChange={handleChange}
                            placeholder="e.g. 250"
                            className="host-form-control"
                        />
                    </div>
                </div>

                {/* Room Type Selection (Custom Cards) */}
                <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <BedDouble className="w-4 h-4 text-gray-400" /> Room Type
                    </p>
                    
                    <div className="grid grid-cols-1 gap-3 mt-2">
                        {roomTypes.map((type) => (
                            <button
                                type="button"
                                key={type.id}
                                onClick={() => setFormData({ ...formData, roomType: type.id })}
                                aria-pressed={formData.roomType === type.id}
                                className={`host-form-option p-4 flex justify-between items-center
                                    ${formData.roomType === type.id 
                                        ? 'border-(--dark-pink) bg-(--pale-pink)' 
                                        : 'bg-white'
                                    }
                                `}
                            >
                                <span className="min-w-0">
                                    <span className={`block font-bold ${formData.roomType === type.id ? 'text-(--dark-pink)' : 'text-gray-800'}`}>
                                        {type.label}
                                    </span>
                                    <span className="mt-0.5 block text-xs text-gray-500">{type.desc}</span>
                                </span>
                                
                                {/* Custom Radio Circle */}
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                                    ${formData.roomType === type.id ? 'border-(--dark-pink)' : 'border-gray-300'}
                                `}>
                                    {formData.roomType === type.id && (
                                        <div className="w-2.5 h-2.5 rounded-full bg-(--dark-pink)"></div>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pt-2 flex justify-end">
                    <Button onClick={() => handleNext(propertyId)} className="host-form-button">
                        Next
                    </Button>
                </div>
            </div>
        </div>
        </div>

        </div>
        
    );
};

export default AddRoom;