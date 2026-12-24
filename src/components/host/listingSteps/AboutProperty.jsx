import property from '../../../../public/images/propertyPng.png';
import { useNavigate } from 'react-router';
import useListingStepNavigation from './useListingStepNavigation';

const AboutProperty = () => {
  const navigate = useNavigate();
  useListingStepNavigation(() => navigate("/host/listings/new/structure"));

  return (
    <div className="host-form-page">
      <div className="listing-intro">
        <div className="listing-intro-copy">
          <span className="host-form-eyebrow">Step 1</span>
          <h1 className="host-form-heading mt-3">Tell us about your property</h1>
          <p className="host-form-copy text-balance">
            Choose the type of property, tell guests which spaces they'll have to
            themselves, and confirm your location.
          </p>
        </div>
        <img
          className="listing-intro-image"
          src={property}
          alt="Illustration of a house" />
      </div>
    </div>
  );
};

export default AboutProperty;
