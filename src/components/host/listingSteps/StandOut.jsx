import property from "../../../../public/images/propertyPng.png";
import { useNavigate } from "react-router";
import useListingStepNavigation from "./useListingStepNavigation";

const StandOut = () => {
  const navigate = useNavigate();
  const handleNext = () => {
    navigate("/host/listings/new/title");
  };
  useListingStepNavigation(handleNext);

  return (
    <div className="host-form-page">
      <div className="listing-intro">
        <div className="listing-intro-copy">
          <span className="host-form-eyebrow">Step 2</span>
          <h1 className="host-form-heading mt-3">Make your place stand out</h1>
          <p className="host-form-copy">
            In this step, you'll add some of the amenities your place offers,
            plus 5 or more photos. Then, you'll create a title and description.
          </p>
        </div>
        <img className="listing-intro-image" src={property} alt="Illustration of a house" />
      </div>
    </div>
  );
};

export default StandOut;
