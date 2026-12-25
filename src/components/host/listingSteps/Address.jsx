import room from "../../../assets/images/bedroom.jpg";
import { Search, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import {useSelector, useDispatch} from 'react-redux';
import {updateAddress} from '../../../js/slices/listingSlice';
import useListingStepNavigation from './useListingStepNavigation';

const Address = () => {
  const dispatch = useDispatch();
    const countries = ["Nepal", "Pakistan", "United States"];
    const [openAddressForm, setOpenAddressForm] = useState(false);  

    const addressFromStore = useSelector((state) => state.listing.newListing.address);

    const [address, setAddress] = useState({
      country: addressFromStore.country || "Nepal",
      street: addressFromStore.street || "",
      city: addressFromStore.city || "",
      province: addressFromStore.province || "",
      postalCode: addressFromStore.postalCode || "",
    });


    const navigate = useNavigate();

    const handleNext = () => {
        dispatch(updateAddress(address));
        navigate("/host/listings/new/about-property");
    }

    useListingStepNavigation(() => setOpenAddressForm(true));

  return (
    <div className="host-form-page">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-(--line) bg-white shadow-xl md:grid-cols-2">
        <div className="relative min-h-56 md:min-h-[32rem]">
          <img
            src={room}
            alt="A welcoming room ready to host guests"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
          <div className="absolute bottom-0 p-6 text-white sm:p-8">
            <span className="text-sm font-semibold uppercase tracking-[0.16em]">Start hosting</span>
            <p className="mt-2 text-2xl font-semibold sm:text-3xl">Share a place guests will love.</p>
          </div>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <span className="host-form-eyebrow">Your listing</span>
          <h1 className="host-form-heading mt-2">Set up your listing</h1>
          <p className="host-form-copy">Start with the location of your place. You can add more details in the next steps.</p>
          <button
            type="button"
            onClick={() => setOpenAddressForm(true)}
            className="mt-7 flex min-h-14 w-full items-center gap-3 rounded-xl border border-(--line) bg-white px-4 text-left transition hover:border-(--dark-pink) hover:bg-[#fff9fc]"
          >
            <Search className="h-5 w-5 shrink-0 text-(--dark-pink)" />
            <span className="text-gray-500">Enter your address</span>
          </button>
        </div>
      </div>

 {/* form  */}
     {openAddressForm && (
        <div id='property-address-form' className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
        <div className="host-form-modal">
            <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <span className="host-form-eyebrow">Location details</span>
                  <h2 className="host-form-heading mt-1 text-2xl">Confirm your address</h2>
                </div>
                <button type="button" aria-label="Close address form" onClick={() => setOpenAddressForm(false)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-gray-200">
                  <X className="h-5 w-5" />
                </button>
            </div>
            {/* country  */}
           <div className="mb-3 space-y-1.5">
            <label htmlFor="address-country" className="block text-sm font-medium text-gray-700">Country</label>
            <select value={address.country}
            id="address-country"
            onChange={(e) => setAddress({...address, country: e.target.value})}
            disabled={true} className="host-form-control disabled:bg-gray-50 disabled:text-gray-500">
              <option value="">Select Country</option>
              {countries.map((country) => (
                <option  key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
           </div>
              {/* street */}
           <div className="mb-3 space-y-1.5">
            <label htmlFor="address-street" className="block text-sm font-medium text-gray-700">Street address</label>
             <input
             id="address-street"
             onChange={(e) => setAddress({...address, street: e.target.value})}
             value={address.street}
               type="text"
               placeholder="Street"
               className="host-form-control"
             />
           </div>

           {/* city */}
           <div className="mb-3 space-y-1.5">
            <label htmlFor="address-city" className="block text-sm font-medium text-gray-700">City</label>
             <input
             id="address-city"
             onChange={(e) => setAddress({...address, city: e.target.value})}
             value={address.city}
               type="text"
               placeholder="City"
               className="host-form-control"
             />
           </div>

           {/* province  */}
           <div className="mb-3 space-y-1.5">
            <label htmlFor="address-province" className="block text-sm font-medium text-gray-700">Province / state</label>
             <input
               id="address-province"
               onChange={(e) => setAddress({...address, province: e.target.value})}
               value={address.province}
               type="text"
               placeholder="Province"
               className="host-form-control"
             />
           </div>

           {/* postal code */}
           <div className="mb-5 space-y-1.5">
            <label htmlFor="address-postal-code" className="block text-sm font-medium text-gray-700">Postal code</label>
             <input
                id="address-postal-code"
                onChange={(e) => setAddress({...address, postalCode: e.target.value})}
                value={address.postalCode}
               type="text"
               placeholder="Postal Code"
               className="host-form-control"
             />
           </div>
          
          
            <button onClick = {handleNext} className="host-form-button w-full">
              Save address and continue
            </button>
        </div>
      </div>
     )}
    </div>
  );
};

export default Address;
