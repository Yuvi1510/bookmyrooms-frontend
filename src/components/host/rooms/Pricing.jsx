import { useState, useEffect } from "react";
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useNavigate, useParams } from "react-router-dom"; // Fixed import
import { useSelector, useDispatch } from 'react-redux';
import { updatePrice } from "../../../js/slices/listingSlice";

const Pricing = () => {
    const dispatch = useDispatch();
    const priceFromStore = useSelector((state) => state.room.newRoom.pricing);
    const [basePrice, setBasePrice] = useState(priceFromStore.basePrice || 1200);
    const [weekendAdjustment, setWeekendAdjustment] = useState(priceFromStore.weekendAdjustment || 5);
    const [cleaningFee, setCleaningFee] = useState(priceFromStore.cleaningFee || 300);

    const [tempBasePrice, setTempBasePrice] = useState(basePrice);
    const [tempWeekendAdjustment, setTempWeekendAdjustment] = useState(weekendAdjustment);
    const [tempCleaningFee, setTempCleaningFee] = useState(cleaningFee);
    const [showForm, setShowForm] = useState(false);
    const navigate = useNavigate();
    const { propertyId } = useParams(); // Get propertyId from URL params

    const handleNext = (propertyId) => {
        dispatch(updatePrice({ basePrice, weekendAdjustment, cleaningFee }));
        navigate(`/host/listings/${propertyId}/rooms/new/photos`);
    }

    useEffect(() => {
        setTempBasePrice(basePrice);
        setTempWeekendAdjustment(weekendAdjustment);
        setTempCleaningFee(cleaningFee)
    }, [basePrice, cleaningFee, weekendAdjustment, showForm])

    const handleBasePriceChange = (action) => {
        if (basePrice === 1) return;
        if (action === "increase") setBasePrice(basePrice + 1);
        else if (action === "decrease") setBasePrice(basePrice - 1);
    }

    const handleWeekendAdjustmentChange = (action) => {
        if ((weekendAdjustment === 0 && action === "decrease") || (weekendAdjustment === 100 && action === "increase")) return;
        if (action === "increase") setWeekendAdjustment(weekendAdjustment + 1);
        else if (action === "decrease") setWeekendAdjustment(weekendAdjustment - 1);
    }

    const handleCleaningFeeChange = (action) => {
        if ((cleaningFee === 0 && action === "decrease")) return;
        if (action === "increase") setCleaningFee(cleaningFee + 1);
        else if (action === "decrease") setCleaningFee(cleaningFee - 1);
    }

    return (
        <div className="host-form-page px-1">
            <div className="host-form-content max-w-2xl">
            <div className="host-form-card">
            <div className="mb-6">
                <span className="host-form-eyebrow">Room details</span>
                <h1 className="host-form-heading mt-2">Let's set your pricing</h1>
                <p className="host-form-copy">Set a nightly rate, optional weekend adjustment, and cleaning fee.</p>
            </div>
            
            <div className="w-full">
                {/* Base Price Card */}
                <div 
                    onClick={() => setShowForm(true)}
                    className="host-form-option mt-3 flex min-h-[4.5rem] cursor-pointer flex-col justify-center p-4"
                >
                    <div className="font-medium text-gray-500">Base price:</div>
                    <div className="font-bold text-xl flex justify-between items-center">
                        <span>Rs.{basePrice}</span>
                        <div className="flex gap-1">
                            <button type="button" aria-label="Increase base price" className="p-2 hover:bg-gray-100 rounded-full transition-colors" onClick={(e) => {e.stopPropagation(); handleBasePriceChange("increase")}}>
                                <ChevronUp className="w-5 h-5"/>
                            </button>
                             <button type="button" aria-label="Decrease base price" className="p-2 hover:bg-gray-100 rounded-full transition-colors" onClick={(e) => {e.stopPropagation(); handleBasePriceChange("decrease")}}>
                               <ChevronDown className="w-5 h-5"/>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Weekend Adjustment Card */}
                <div onClick={() => setShowForm(true)}
                    className="host-form-option mt-3 flex min-h-[4.5rem] cursor-pointer flex-col justify-center p-4"
                >
                    <div className="font-medium text-gray-500">Weekend Adjustment:</div>
                    <div className="font-bold text-xl flex justify-between items-center">
                        <div className="flex flex-col sm:flex-row sm:gap-2 sm:items-center">
                            <span>+{weekendAdjustment}%</span>
                            <span className="text-xs sm:text-sm font-normal text-gray-500">
                                (Rs.{basePrice + (basePrice * weekendAdjustment / 100)} on Fri & Sat)
                            </span>
                        </div>
                        
                        <div className="flex gap-1">
                            <button type="button" aria-label="Increase weekend adjustment" className="p-2 hover:bg-gray-100 rounded-full transition-colors" onClick={(e) => {e.stopPropagation(); handleWeekendAdjustmentChange("increase")}}>
                                <ChevronUp className="w-5 h-5"/>
                            </button>
                             <button type="button" aria-label="Decrease weekend adjustment" className="p-2 hover:bg-gray-100 rounded-full transition-colors" onClick={(e) => {e.stopPropagation(); handleWeekendAdjustmentChange("decrease")}}>
                               <ChevronDown className="w-5 h-5"/>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Cleaning Fee Card */}
                <div onClick={() => setShowForm(true)}
                    className="host-form-option mt-3 flex min-h-[4.5rem] cursor-pointer flex-col justify-center p-4"
                >
                    <div className="font-medium text-gray-500">Cleaning Fee:</div>
                    <div className="font-bold text-xl flex justify-between items-center">
                        <span>Rs.{cleaningFee}</span>
                        <div className="flex gap-1">
                            <button type="button" aria-label="Increase cleaning fee" className="p-2 hover:bg-gray-100 rounded-full transition-colors" onClick={(e) => {e.stopPropagation(); handleCleaningFeeChange("increase")}}>
                                <ChevronUp className="w-5 h-5"/>
                            </button>
                             <button type="button" aria-label="Decrease cleaning fee" className="p-2 hover:bg-gray-100 rounded-full transition-colors" onClick={(e) => {e.stopPropagation(); handleCleaningFeeChange("decrease")}}>
                               <ChevronDown className="w-5 h-5"/>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Next Button */}
                <div className="w-full flex justify-end mt-6">
                    <button
                        onClick={() => handleNext(propertyId)}
                        className="host-form-button"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center p-4">
                    <div className="host-form-modal relative">
                        
                        <button 
                            onClick={() => setShowForm(false)} 
                            aria-label="Close pricing form"
                            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-800"
                        >
                            X
                        </button>
                        
                        <div className="mb-5 pr-10">
                            <span className="host-form-eyebrow">Pricing</span>
                            <h2 className="host-form-heading mt-1 text-2xl">Set your pricing</h2>
                        </div>
                        
                        <div className="w-full flex flex-col gap-4 rounded-xl border border-(--line) bg-gray-50/70 p-4">
                            <div className="flex flex-col gap-1">
                                <label htmlFor="base-price" className="font-medium text-gray-700">Base price:</label>
                                <input id="base-price"
                                    type="number" value={tempBasePrice}
                                    onChange={(e)=> setTempBasePrice(Math.max(0, e.target.value))}
                                    className="host-form-control"/>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="weekend-adjustment" className="font-medium text-gray-700">Weekend adjustment (%):</label>
                                <input id="weekend-adjustment" type="number" value={tempWeekendAdjustment}
                                    onChange={(e)=> setTempWeekendAdjustment(Math.max(0, e.target.value))} 
                                    className="host-form-control"/>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="cleaning-fee" className="font-medium text-gray-700">Cleaning fee:</label>
                                <input id="cleaning-fee" type="number" value={tempCleaningFee}
                                    onChange={(e)=> setTempCleaningFee(Math.max(0, e.target.value))} 
                                    className="host-form-control"/>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                setBasePrice(tempBasePrice);
                                setWeekendAdjustment(tempWeekendAdjustment);
                                setCleaningFee(tempCleaningFee);
                                setShowForm(false);
                            }}
                            className="host-form-button mt-6 w-full"
                        >
                            Ok
                        </button>
                    </div>
                    </div>
            )}
        </div>
        </div>
        </div>
    )
}

export default Pricing