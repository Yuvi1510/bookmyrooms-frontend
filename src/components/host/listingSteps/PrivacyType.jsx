import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { useState } from "react";
import { House, DoorOpen, UserGroup } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { updatePrivacyType } from "../../../js/slices/listingSlice";
import useListingStepNavigation from "./useListingStepNavigation";

const PrivacyType = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const selectedPrivacyTypeFromStore = useSelector((state) => state.listing.newListing.privacyType);
  const [selectedOption, setSelectedOption] = useState(selectedPrivacyTypeFromStore);
  
  const privacyOptions = [
    {
      id: 1,
      privacyType: "Entire Place",
      description: "Guests have the whole place to themselves.",
      icon: House,
    },
    {
      id: 2,
      privacyType: "Private Room",
      description:
        "Guests have their own private room in a home, plus access to shared spaces.",
      icon: DoorOpen,
    },
    {
      id: 3,
      privacyType: "Shared Room",
      description:
        "Guests share a room with others in a professionally managed space with staffs available 24/7.",
      icon: UserGroup,
    },
  ];

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };


  // check if one option has been selelcted
  const handleNext = () => {
    if (!selectedOption) {
      toast.error("Please select an option before proceeding.", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    // update the redux store
    console.log("Selected Option:", selectedOption);
    dispatch(updatePrivacyType(selectedOption));
    navigate("/host/listings/new/location");
  };
  useListingStepNavigation(handleNext);

  return (
    <div className="host-form-page px-1">
      <div className="host-form-content">
      <div className="host-form-card">
      <div className="mb-7 text-center">
        <span className="host-form-eyebrow">Guest experience</span>
        <h1 className="host-form-heading mt-2">
          What type of place will guests have?
        </h1>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {privacyOptions.map((item) => {
          return (
            <button
              type="button"
              aria-pressed={selectedOption === item.privacyType}
              className="host-form-option flex items-center justify-between gap-4 p-4 sm:p-5"
              key={item.id}
              onClick={() => handleOptionClick(item.privacyType)}
            >
              <div className="min-w-0">
                <p className="font-semibold">{item.privacyType}</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.description}</p>
              </div>
              <item.icon className="h-8 w-8 shrink-0 text-(--dark-pink)" />
            </button>
          );
        })}
      </div>
      </div>
      </div>
    </div>
  );
};

export default PrivacyType;
