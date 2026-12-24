import { getPropertyIcon } from '../../../js/utils/propertyIcon';
import {useNavigate} from 'react-router';
import { toast } from 'react-toastify';
import { useState } from 'react';
import {useSelector, useDispatch} from 'react-redux';
import { updatePropertyStructure } from '../../../js/slices/listingSlice';
import useListingStepNavigation from './useListingStepNavigation';

const PropertyStructure = () => {
    const dispatch = useDispatch();
    
    // get the selected structure from the store
    const selectedStructureFromStore = useSelector((state) => state.listing.newListing.propertyStructure);
    const [selectedOption, setSelectedOption] = useState(selectedStructureFromStore);


    const navigate = useNavigate();
    const structureOptions = [
        { id: 1, name: 'Apartment' },
        { id: 2, name: 'House' },
        { id: 3, name: 'Villa' },
        { id: 4, name: 'Guesthouse' },
        { id: 5, name: 'Hotel' },
    ];

    const handleOptionClick = (option) => {
       setSelectedOption(option);
    }


    // check if one option has been selelcted
    const handleNext = () => {
        if (!selectedOption) {
            toast.error('Please select an option before proceeding.', {
                position: "top-right",
                autoClose: 3000,
            });
            return;
        }
        // update the redux store
        dispatch(updatePropertyStructure(selectedOption));
        navigate('/host/listings/new/privacy-type');
    };
    useListingStepNavigation(handleNext);

    return (
        <div className="host-form-page px-1">
        <div className="host-form-content">
        <div className="host-form-card">
        <div className="mb-7 text-center">
            <span className="host-form-eyebrow">Property basics</span>
            <h1 className="host-form-heading mt-2">Which of these best describes your property?</h1>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {structureOptions.map((item) => {
                const IconComponent = getPropertyIcon(item.name);
                return(<button
                    type="button"
                    aria-pressed={selectedOption === item.name}
                    className="host-form-option flex min-h-32 flex-col items-center justify-center p-4"
                    key={item.id}
                    onClick={() => handleOptionClick(item.name)}
                >
                    <IconComponent className="h-10 w-10 text-(--dark-pink)" />
                    <span className="mt-3 text-center font-medium">{item.name}</span>
                </button>)
            })}
        </div>
        </div>
        </div>
        </div> 
    )
}

export default PropertyStructure;