import { useState, useRef, useEffect } from "react";
import { Trash } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import axiosClient from "../../js/services/axiosClient";
import Error from "../../exceptions/Error";
import useListingStepNavigation from "../host/listingSteps/useListingStepNavigation";

const PhotoForm = ({title, description, formData, allowMultiple, uploadUrl, redirectUrl }) => {
    
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const fileInputRef = useRef();
  const fileInputRef2 = useRef();
  const [selectedImages, setSelectedImages] = useState([]);
  const navigate = useNavigate();

  const toggleForm = () => {
    setShowForm(!showForm);
  }

  const handleImagePreview = (event) => {
    const files = Array.from(event.target.files);

    const imagePreviews = files.map((f) => ({
      f,
      preview: URL.createObjectURL(f),
    }))
    
    setSelectedImages((prev) => [...prev, ...imagePreviews]);
    event.target.value = null; 
  }

  const removeImage = (index) => () => {
    URL.revokeObjectURL(selectedImages[index].preview);
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  }

  const handleUpload = async (data, uploadUrl) => {
    console.log("data", data);
    console.log("uploadUrl", uploadUrl);
    const formData = new FormData();
    
    if(data){
        const jsonBlob = new Blob([JSON.stringify(data)], { type: 'application/json' });
        formData.append('data', jsonBlob);
    }

    selectedImages.forEach((image) => {
        formData.append('images', image.f);
        // if multiple items are appended to the same key, it will be treated as an array on the server side
    });

    try {
      setLoading(true);
        const response = await axiosClient.post(uploadUrl, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        console.log("Uploaded successfully", response.data);
        toast.success("Uploaded successfully");
        navigate(redirectUrl);
    } catch (error) {
      setError(true);
    console.error("Upload failed", error.response?.data );
    } finally {
      setLoading(false);
    }
  };

  useListingStepNavigation(
    () => handleUpload(formData, uploadUrl),
    { label: "Finish", disabled: loading || error || selectedImages.length === 0 }
  );

  useEffect(() => {
    return () => {
      selectedImages.forEach((image) => URL.revokeObjectURL(image.preview));
    };
  }, []);

  if(error) return <Error/>;

  if(loading){
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-(--dark-pink)"></div>
      </div>
    );
  }

  return (
    <div className="host-form-page host-photo-form relative flex-col items-center px-4 py-10">
        <span className="host-form-eyebrow">Photos</span>
        <h1 className="host-form-heading mt-2 text-center">{title}</h1>
        <p className="host-form-copy max-w-xl text-center">{description}</p>
        
        <div className="host-photo-dropzone mt-6 flex h-64 w-full max-w-xl flex-col items-center justify-center rounded-2xl border-2 border-dashed md:h-80">
            <img src="/images/camera.avif" alt="Camera" className="w-16 h-16 opacity-70" />
            <button 
                onClick={toggleForm} 
                className="host-form-button mt-4"
            >
                Upload Photos
            </button>
        </div>
        
        {showForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                <div className="host-form-modal host-photo-modal relative flex flex-col items-center">
                    <div className="absolute top-4 right-4">
                        <button aria-label="Close photo upload" onClick={toggleForm} className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800">
                            X
                        </button>
                    </div>
                    <div className="mb-4">
                        <p className="text-xl font-bold text-(--ink)">Upload Photos</p>
                    </div>
                    <div className="host-photo-dropzone w-full rounded-xl border-2 border-dashed py-12 flex flex-col items-center justify-center">
                        <p className="text-(--ink) font-medium mb-4">Select your photo</p>
                        <button 
                            onClick={() => fileInputRef.current.click()} 
                            className="host-form-button"
                        >
                            Browse
                        </button>
                        <input multiple={allowMultiple} type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImagePreview} />
                    </div>
                </div>
            </div>
        )}

        {selectedImages.length > 0 && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                <div className="host-form-modal host-photo-modal relative flex flex-col">
                    <div className="absolute top-4 right-4">
                        <button aria-label="Close photo preview" onClick={() => setSelectedImages([])} className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800">
                            X
                        </button>
                    </div>
                    
                    <div className="mb-4">
                        <p className="text-xl font-bold text-(--ink)">Preview Photos</p>
                    </div>

                    <div className="overflow-y-auto w-full border-2 rounded-xl border-gray-200 p-2 flex-grow">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                            {selectedImages.map((image, index) => (
                                <div key={index} className="relative aspect-square border rounded-lg overflow-hidden bg-gray-50">
                                    <button 
                                        onClick={removeImage(index)} 
                                        className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center z-10 shadow-sm transition-colors"
                                    >
                                        <Trash size={12} />
                                    </button>
                                    <img src={image.preview} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col justify-end gap-3 border-t pt-4 sm:flex-row">
                        <button 
                            onClick={() => fileInputRef2.current.click()} 
                            className="host-form-button !bg-gray-100 !text-(--ink) hover:!bg-gray-200 sm:w-auto"
                        >
                            Browse
                        </button>
                        <input multiple={allowMultiple} type="file" accept="image/*" ref={fileInputRef2} className="hidden" onChange={handleImagePreview} />

                            <button 
                            onClick={() => handleUpload(formData, uploadUrl)} 
                            className="host-form-button  bg-(--dark-pink) hover:bg-(--dark-pink-hover) sm:w-auto"
                        >
                            Upload
                        </button>
                    </div>
                        </div>
                    </div>
        )}
    </div>
  )
}

export default PhotoForm;