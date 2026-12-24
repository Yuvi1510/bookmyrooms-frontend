import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import {useSelector, useDispatch} from 'react-redux';
import { updateDescription } from "../../../js/slices/listingSlice";
import useListingStepNavigation from "./useListingStepNavigation";

const Description = () => {
  const dispatch = useDispatch();
  const descriptionFromStore = useSelector((state) => state.listing.newListing.description);
  const [description, setDescription] = useState(descriptionFromStore);
  const [charLength, setCharLength] = useState(description.length);
  const textRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    textRef.current.focus();
  }, []);

  const handleTextChange = (e) => {
    const text = e.target.value;
    setCharLength(text.length);
  };

  const handleNext = () => {
    dispatch(updateDescription(description)); 
    navigate("/host/listings/new/photos");
  };
  useListingStepNavigation(handleNext, { disabled: charLength < 15 });

  return (
    <div className="host-form-page">
      <div className="host-form-content">
        <div className="host-form-card">
          <span className="host-form-eyebrow">Step 4 · The details</span>
          <h1 className="host-form-heading mt-2">Describe your property</h1>
          <p className="host-form-copy">Share what makes your place special in at least 15 characters.</p>
          <div className="mt-6">
            <label className="mb-2 block text-sm font-semibold text-(--ink)" htmlFor="listing-description">Property description</label>
            <textarea
              id="listing-description"
              value={description}
              ref={textRef}
              className="host-form-control min-h-48 resize-y"
              maxLength={500}
              onChange={(e) => {
                setDescription(e.target.value);
                handleTextChange(e);
              }}
            />
            <div className="mt-3 flex flex-col-reverse items-start justify-between gap-3 sm:flex-row sm:items-center">
              <span className="text-sm text-gray-500">{charLength}/500 characters</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Description;
