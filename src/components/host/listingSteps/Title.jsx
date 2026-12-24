import {useState, useRef, useEffect} from "react";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from 'react-redux';
import { updateTitle } from "../../../js/slices/listingSlice";
import useListingStepNavigation from "./useListingStepNavigation";

const Title = () => {
    const dispatch = useDispatch();
    const titleFromStore = useSelector((state) => state.listing.newListing.title);
    const [title, setTitle] = useState(titleFromStore || "");
    const [charLength, setCharLemgth] = useState(title.length);
    const textRef = useRef();
    const navigate = useNavigate();

    useEffect(() => {
      textRef.current.focus();
    }, []);

    const changeLength = (e) => {
      setCharLemgth(e.target.value.length);
    }

    const handleNext = () => {
      if(charLength < 5) {
        toast.error("Please enter a title with atleast five characters.",{
          position: "top-right",
          autoClose: 3000,
        });
        return;
      }
      dispatch(updateTitle(title));
      navigate("/host/listings/new/description");
    };
    useListingStepNavigation(handleNext, { disabled: charLength < 5 });

  return (
    <div className="host-form-page">
      <div className="host-form-content">
        <div className="host-form-card">
          <span className="host-form-eyebrow">Step 3 · Your listing title</span>
          <h1 className="host-form-heading mt-2">Now let's give your property a title</h1>
          <p className="host-form-copy">Please enter at least five characters. You can always change it later.</p>
          <div className="mt-6">
            <label className="mb-2 block text-sm font-semibold text-(--ink)" htmlFor="listing-title">Listing title</label>
            <textarea
              id="listing-title"
              value={title}
              ref={textRef}
              onChange={(e) => {setTitle(e.target.value); changeLength(e);}}
              className="host-form-control min-h-36 resize-y"
              maxLength={50}
            />
            <div className="mt-3 flex flex-col-reverse items-start justify-between gap-3 sm:flex-row sm:items-center">
              <span className="text-sm text-gray-500">{charLength}/50 characters</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Title;
