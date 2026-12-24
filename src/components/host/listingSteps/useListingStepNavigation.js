import { useEffect, useRef } from "react";
import { useOutletContext } from "react-router-dom";

const useListingStepNavigation = (onNext, { label = "Next", disabled = false } = {}) => {
    const { registerStepActions } = useOutletContext() || {};
    const onNextRef = useRef(onNext);
    const labelRef = useRef(label);
    const disabledRef = useRef(disabled);

    useEffect(() => {
        onNextRef.current = onNext;
    }, [onNext]);

    useEffect(() => {
        if (!registerStepActions) return undefined;

        labelRef.current = label;
        disabledRef.current = disabled;
        registerStepActions({
            onNext: () => onNextRef.current(),
            getLabel: () => labelRef.current,
            isDisabled: () => disabledRef.current,
        });

        return () => registerStepActions(null);
    }, [registerStepActions, label, disabled]);
};

export default useListingStepNavigation;
