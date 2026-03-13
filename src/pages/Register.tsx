import { useState, type ChangeEvent } from 'react';
import { QrCode, CheckCircle } from 'lucide-react';
import InputField from '../components/InputField';
import Button from '../components/Button';
import SectionWrapper from '../components/SectionWrapper';
import { registerHotel } from '../api/api'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() { 
  const [formData, setFormData] = useState({
    businessName: '',
    industry: '',
    ownerName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone_number: '',
    address: '',
    acceptTerms: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (!formData.acceptTerms) {
      setError('Please accept the Terms & Privacy Policy');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        businessName: formData.businessName,
        industry: formData.industry,
        ownerName: formData.ownerName,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        phone_number: formData.phone_number,
        address: formData.address,
        users: [],
        logo: undefined, 
      };
      
      const response = await registerHotel(payload);
      console.log('Registration Successful:', response);
      setSubmitted(true);
      setTimeout(() => {
        navigate('/login'); 
      }, 3000);

    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        let errorMessage = err.response.data.message || 'Registration failed. Please try again.';
        if (Array.isArray(errorMessage)) {
            errorMessage = errorMessage.join('. ');
        }
        setError(errorMessage);
        if (errorMessage.includes('Email already registered')) {
            setError('This email is already registered.');
        }
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <SectionWrapper className="pt-32 min-h-screen flex items-center justify-center">
        <div className="max-w-lg mx-auto text-center animate-scaleIn">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to BandAccess!
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Your account has been created successfully. Redirecting to login...
          </p>
          <Button className="mt-8" onClick={() => navigate('/login')}> 
            Go to Login
          </Button>
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper className="pt-24 pb-20 min-h-screen">
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        <div className="relative hidden lg:block animate-fadeInLeft">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl blur-3xl opacity-20"></div>
          <div className="relative bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-12 text-white shadow-xl">
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <QrCode className="w-6 h-6 text-white animate-pulse" />
                </div>
                <span className="text-2xl font-bold">BandAccess</span>
              </div>
              <h2 className="text-4xl font-bold mb-4">
                Join Hundreds of Facilities Worldwide
              </h2>
              <p className="text-lg opacity-90">
                Start your 14-day free trial today. No credit card required.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { value: '500+', label: 'Active Facilities' },
                { value: '50K+', label: 'Daily Scans' },
                { value: '4.9/5', label: 'Customer Rating' },
              ].map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:bg-white/20 transition-colors animate-slideUp" style={{ animationDelay: `${index * 0.15}s` }}>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl border border-gray-100 animate-fadeInRight">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
            <p className="text-gray-600">
              Get started with BandAccess in minutes
            </p>
          </div>
          
          {error && (
            <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
                {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-2">
            <InputField
              label="Business Name"
              name="businessName"
              placeholder="e.g., Sunset Resort"
              required
              value={formData.businessName}
              onChange={handleChange}
            />

            <InputField
              label="Industry"
              name="industry"
              required
              value={formData.industry}
              onChange={handleChange}
              options={[
                { value: 'hotel', label: 'Hotel' },
                { value: 'gaming_center', label: 'Gaming Center' },
                { value: 'event_hall', label: 'Event Hall' },
                { value: 'resort', label: 'Resort' },
                { value: 'water_park', label: 'Water Park' },
                { value: 'other', label: 'Other' },
              ]}
            />

            <InputField
              label="Owner Name"
              name="ownerName"
              placeholder="John Doe"
              required
              value={formData.ownerName}
              onChange={handleChange}
            />

            <InputField
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={handleChange}
            />
            
            <InputField
              label="Phone Number"
              name="phone_number"
              placeholder="+94..."
              required
              value={formData.phone_number}
              onChange={handleChange}
            />
            
            <InputField
              label="Address"
              name="address"
              placeholder="123 Main Street"
              required
              value={formData.address}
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

            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="••••••••"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
            />

            <div className="mb-6 pt-2">
              <label className="flex items-start cursor-pointer group">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 mt-0.5 transition-colors group-hover:border-blue-500"
                  required
                />
                <span className="ml-3 text-sm text-gray-700">
                  I accept the{' '}
                  <button type="button" className="text-blue-600 hover:underline font-medium">
                    Terms of Service
                  </button>
                  {' '}and{' '}
                  <button type="button" className="text-blue-600 hover:underline font-medium">
                    Privacy Policy
                  </button>
                </span>
              </label>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Registering...' : 'Create Account'}
            </Button>

            <p className="text-center text-sm text-gray-600 mt-6">
              Already have an account?{' '}
              <button 
                type="button" 
                onClick={() => navigate('/login')}
                className="text-blue-600 font-medium hover:underline"
              >
                Sign In
              </button>
            </p>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}