import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import axiosClient from '@/js/services/axiosClient';

const Register = ({ open, onOpenChange, onSwitchToLogin }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        "fullName":"",
        "dob":"",
        "email":"",
        "phone":"",
        "password":""
    });

    const handleSubmit = async (event) => {
        setIsLoading(true);
        event.preventDefault();
        
        try{
            console.log(formData);
        const response = await axiosClient.post('/users/register', formData);

        console.log('Registration response:', response.data);

        toast.success('Registration successful! You can now log in.');
        onSwitchToLogin(); // Switch to login dialog after successful registration
        }catch(error){
            console.error('Error during registration:', error);
        }finally{

            setIsLoading(false)
        }

    };

    const handleGoogleDemo = () => {
        toast.info('Google registration is a demo and is not connected yet.');
    };


    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-(--line) bg-white p-6 text-(--ink) shadow-2xl sm:max-w-md sm:p-8">
                <DialogHeader className="mb-1 space-y-2 text-left">
                    <DialogTitle className="text-2xl font-bold tracking-tight">
                        Create your account
                    </DialogTitle>
                    <DialogDescription>
                        Sign up to plan your next stay or list your property.
                    </DialogDescription>
                </DialogHeader>

                <form className="space-y-3.5" onSubmit={handleSubmit}>
                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium" htmlFor="register-full-name">Full name</label>
                        <input
                            id="register-full-name"
                            className="host-form-control"
                            type="text"
                            name="fullName"
                            autoComplete="name"
                            placeholder="Your full name"
                            required
                            onChange={(e) => setFormData({...formData, fullName:e.target.value})}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium" htmlFor="register-dob">Date of birth</label>
                        <input
                            id="register-dob"
                            className="host-form-control"
                            type="date"
                            name="dateOfBirth"
                            autoComplete="bday"
                            required
                            onChange={(e) => setFormData({...formData, dob:e.target.value})}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium" htmlFor="register-email">Email</label>
                        <input
                            id="register-email"
                            className="host-form-control"
                            type="email"
                            name="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            required
                            onChange={(e) => setFormData({...formData, email:e.target.value})}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium" htmlFor="register-phone">Phone number</label>
                        <input
                            id="register-phone"
                            className="host-form-control"
                            type="tel"
                            name="phone"
                            autoComplete="tel"
                            placeholder="+977 98XXXXXXXX"
                            required
                            onChange={(e) => setFormData({...formData, phone:e.target.value})}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium" htmlFor="register-password">Password</label>
                        <div className="relative">
                            <input
                                id="register-password"
                                className="host-form-control pr-12"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                autoComplete="new-password"
                                minLength={8}
                                placeholder="At least 8 characters"
                                required
                                onChange={(e) => setFormData({...formData, password:e.target.value})}
                            />
                            <button
                                type="button"
                                className="absolute inset-y-0 right-2 flex w-10 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-(--ink)"
                                onClick={() => setShowPassword((visible) => !visible)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                aria-pressed={showPassword}
                            >
                                {showPassword
                                    ? <EyeOff className="h-5 w-5" aria-hidden="true" />
                                    : <Eye className="h-5 w-5" aria-hidden="true" />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="host-form-button w-full">
                        {isLoading && 
                        <div className="flex justify-center items-center">
                {/* <span className='px-3' >Loading...</span> */}
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-(--dark-pink)"></div>
      </div>
}
                        {!isLoading && 
                        <span>Create account</span>
                        }
                    </button>
                </form>

                <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="h-px flex-1 bg-(--line)" />
                    or
                    <span className="h-px flex-1 bg-(--line)" />
                </div>

                <button
                    type="button"
                    onClick={handleGoogleDemo}
                    className="flex min-h-11 w-full items-center justify-center gap-3 rounded-xl border border-(--line) bg-white px-4 text-sm font-semibold transition-colors hover:bg-(--subtle-bg)"
                >
                    <span className="font-bold text-[#4285f4]" aria-hidden="true">G</span>
                    Continue with Google <span className="font-normal text-gray-500">(demo)</span>
                </button>

                <p className="text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <button
                        type="button"
                        className="font-semibold text-(--dark-pink) hover:underline"
                        onClick={onSwitchToLogin}
                    >
                        Log in
                    </button>
                </p>
            </DialogContent>
        </Dialog>
    );
};

export default Register;
