import { useCallback, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

const listingSteps = [
    { path: "/host/listings/new", label: "Address" },
    { path: "/host/listings/new/about-property", label: "Property basics" },
    { path: "/host/listings/new/structure", label: "Property type" },
    { path: "/host/listings/new/privacy-type", label: "Guest space" },
    { path: "/host/listings/new/location", label: "Map location" },
    { path: "/host/listings/new/stand-out", label: "Make it memorable" },
    { path: "/host/listings/new/title", label: "Listing title" },
    { path: "/host/listings/new/description", label: "Description" },
    { path: "/host/listings/new/photos", label: "Photos" },
];

const AddListings = () => {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const [stepActions, setStepActions] = useState(null);
    const registerStepActions = useCallback((actions) => {
        setStepActions(actions);
    }, []);
    const currentStepIndex = Math.max(
        listingSteps.findIndex((step) => step.path === pathname),
        0
    );
    const currentStep = listingSteps[currentStepIndex];
    const progress = ((currentStepIndex + 1) / listingSteps.length) * 100;

    return (
        <div className="listing-flow">
            <section className="listing-progress" aria-label="Listing progress">
                <div className="listing-progress-heading">
                    <button
                        type="button"
                        className="listing-exit-button"
                        onClick={() => navigate("/host/listings")}
                    >
                        <span aria-hidden="true">&larr;</span> Listings
                    </button>
                    <span className="listing-progress-title">
                        Add listing - {currentStepIndex + 1} of {listingSteps.length}
                    </span>
                    <span className="listing-progress-step">{currentStep.label}</span>
                </div>
                <div
                    className="listing-progress-track"
                    role="progressbar"
                    aria-label="Listing setup progress"
                    aria-valuemin={1}
                    aria-valuemax={listingSteps.length}
                    aria-valuenow={currentStepIndex + 1}
                >
                    <div className="listing-progress-value" style={{ width: `${progress}%` }} />
                </div>
            </section>

            <Outlet context={{ registerStepActions }} />

            <section className="listing-step-actions" aria-label="Listing step navigation">
                <div className="listing-step-actions-inner">
                    <button
                        type="button"
                        className="listing-back-button"
                        onClick={() => navigate(listingSteps[currentStepIndex - 1]?.path || "/host/listings")}
                    >
                        Back
                    </button>
                    <button
                        type="button"
                        className="host-form-button listing-next-button"
                        disabled={!stepActions || stepActions.isDisabled()}
                        onClick={() => stepActions?.onNext()}
                    >
                        {stepActions?.getLabel() || "Next"}
                    </button>
                </div>
            </section>
        </div>
    );
}

export default AddListings;