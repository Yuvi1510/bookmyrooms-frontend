import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {useSelector, useDispatch} from 'react-redux';
import { setCapacity } from "../../../js/slices/roomSlice";

const FloorPlan = () => {
    const dispatch = useDispatch();
    const { propertyId } = useParams(); 
    const capacityFromStore = useSelector((state) => state.room.newRoom.capacity);

    const [guests, setGuests] = useState(capacityFromStore.guests || 1);
    const [bedrooms, setBedrooms] = useState(capacityFromStore.bedrooms || 1);
    const [beds, setBeds] = useState(capacityFromStore.beds || 1);
    const [bathrooms, setBathrooms] = useState(capacityFromStore.bathrooms || 1);

    const navigate = useNavigate();

    const handleNext = (id) => {
        dispatch(setCapacity({guests, bedrooms, beds, bathrooms}));
        navigate(`/host/listings/${id}/rooms/new/pricing`);
    }

  return (
    <div className="host-form-page px-1">
      <div className="host-form-content max-w-2xl">
      
      <div className="host-form-card">
        <div>
          <span className="host-form-eyebrow">Room details</span>
          <h1 className="host-form-heading mt-2">Tell us about your place</h1>
          <p className="host-form-copy">You will add more details later, like bed types.</p>
        </div>
        
        <div className="grid grid-cols-1 gap-4 mt-8">
          
          {/* Guests */}
          <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-(--line) py-4">
            <div className="font-medium text-(--ink)">Guests</div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Decrease guests"
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-white text-lg transition-colors hover:bg-(--subtle-bg)">
                  -
              </button>
              <span className="mx-2 w-4 text-center font-medium">{guests}</span>
              <button
                type="button"
                aria-label="Increase guests"
                onClick={() => setGuests(guests + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-white text-lg transition-colors hover:bg-(--subtle-bg)">
                  +
              </button>
            </div>
          </div>

          {/* Bedrooms */}
          <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-(--line) py-4">
            <div className="font-medium text-(--ink)">Bedrooms</div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Decrease bedrooms"
                onClick={() => setBedrooms(Math.max(1, bedrooms - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-white text-lg transition-colors hover:bg-(--subtle-bg)">
                  -
              </button>
              <span className="mx-2 w-4 text-center font-medium">{bedrooms}</span>
              <button
                type="button"
                aria-label="Increase bedrooms"
                onClick={() => setBedrooms(bedrooms + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-white text-lg transition-colors hover:bg-(--subtle-bg)">
                  +
              </button>
            </div>
          </div>

          {/* Beds */}
          <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-(--line) py-4">
            <div className="font-medium text-(--ink)">Beds</div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Decrease beds"
                onClick={() => setBeds(Math.max(1, beds - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-white text-lg transition-colors hover:bg-(--subtle-bg)">
                  -
              </button>
              <span className="mx-2 w-4 text-center font-medium">{beds}</span>
              <button
                type="button"
                aria-label="Increase beds"
                onClick={() => setBeds(beds + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-white text-lg transition-colors hover:bg-(--subtle-bg)">
                  +
              </button>
            </div>
          </div>

          {/* Bathrooms */}
          <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-(--line) py-4">
            <div className="font-medium text-(--ink)">Bathrooms</div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Decrease bathrooms"
                onClick={() => setBathrooms(Math.max(1, bathrooms - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-white text-lg transition-colors hover:bg-(--subtle-bg)">
                  -
              </button>
              <span className="mx-2 w-4 text-center font-medium">{bathrooms}</span>
              <button
                type="button"
                aria-label="Increase bathrooms"
                onClick={() => setBathrooms(bathrooms + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-(--line) bg-white text-lg transition-colors hover:bg-(--subtle-bg)">
                  +
              </button>
            </div>
          </div>

        </div>
      </div>

        <div className="mt-5 flex justify-end">
            <button 
                className="host-form-button"
                onClick={() => handleNext(propertyId)} 
            >
                Next
            </button>
        </div>
        </div>
    </div>
  );
};

export default FloorPlan;