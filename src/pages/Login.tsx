import { useState, type ChangeEvent } from 'react';
import { QrCode, LogIn, Shield } from 'lucide-react';
import InputField from '../components/InputField';
import Button from '../components/Button';
import SectionWrapper from '../components/SectionWrapper';
import { loginHotel } from '../api/api'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 
interface LoginProps {
    onLoginSuccess: (hotelNameSlug: string) => void; 
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

export default function Login({ onLoginSuccess }: LoginProps) { 
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const validateForm = () => {
        if (!formData.email || !formData.password) {
            setError('Both email and password are required.');
            return false;
        }

        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address.');
            return false;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return false;
        }

        setError(null);
        return true;
    };

    const slugifyHotelName = (name: string): string => {
        return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        if (!validateForm()) {
            setLoading(false);
            return;
        }
        
        try {
            const response = await loginHotel(formData);
            localStorage.setItem('accessToken', response.access_token);
            localStorage.setItem('hotelInfo', JSON.stringify(response.hotel));
            console.log('Login successful with token:', response.access_token);
            const hotelNameSlug = slugifyHotelName(response.hotel.hotel_name);
            onLoginSuccess(hotelNameSlug); 

        } catch (err) {
            if (axios.isAxiosError(err) && err.response) {
                let errorMessage = err.response.data.message || 'Login failed. Please check your credentials.';
                if (Array.isArray(errorMessage)) {
                    errorMessage = errorMessage.join('. ');
                }
                setError(errorMessage);
            } else {
                setError('An unexpected error occurred during login.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <SectionWrapper className="pt-32 pb-20 min-h-screen flex items-center justify-center">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
                <div className="relative hidden lg:block animate-fadeInLeft">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl blur-3xl opacity-20"></div>
                    <div className="relative bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-12 text-white shadow-xl">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                <QrCode className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold">BandAccess Admin</span>
                        </div>
                        <h2 className="text-3xl font-bold mb-4">
                            Seamless Access to Your Facility Dashboard
                        </h2>
                        <p className="text-lg opacity-90">
                            Manage all operations, track real-time usage, and control billing with ease.
                        </p>
                        
                        <div className="mt-8">
                            <ul className="space-y-3">
                                <li className="flex items-center opacity-90 animate-slideUp" style={{ animationDelay: '0.1s' }}>
                                    <LogIn className="w-5 h-5 mr-3 flex-shrink-0" /> Real-time Analytics
                                </li>
                                <li className="flex items-center opacity-90 animate-slideUp" style={{ animationDelay: '0.2s' }}>
                                    <Shield className="w-5 h-5 mr-3 flex-shrink-0" /> Secure and Compliant
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl border border-gray-100 animate-fadeInRight">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                        <p className="text-gray-600">
                            Log in to continue managing your facilities
                        </p>
                    </div>

                    {error && (
                        <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <InputField
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="admin@sunsetresort.com"
                            required
                            value={formData.email}
                            onChange={handleChange}
                        />

                        <InputField
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            required
                            value={formData.password}
                            onChange={handleChange}
                        />

                        {/* <div className="flex justify-end">
                            <button type="button" className="text-sm text-blue-600 font-medium hover:underline">
                                Forgot Password?
                            </button>
                        </div> */}

                        <Button type="submit" className="w-full" icon={LogIn} disabled={loading}>
                            {loading ? 'Signing In...' : 'Sign In'}
                        </Button>

                        <p className="text-center text-sm text-gray-600 mt-6">
                            Don't have an account?{' '}
                            <button 
                                type="button" 
                                onClick={() => navigate('/register')} 
                                className="text-blue-600 font-medium hover:underline"
                            >
                                Register Now
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </SectionWrapper>
    );
}