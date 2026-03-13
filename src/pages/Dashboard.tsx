import {
  LogOut,
  Home,
  Users,
  QrCode,
  TrendingUp,
  Settings,
  User,
  Upload,
  Loader2,
  List,
  X,
  DollarSign,
  CheckCircle,
  Clock,
  ClipboardList,
  Search,
  Printer, 
  Palette, 
  Image as ImageIcon, 
  Trash2 
} from "lucide-react"; 
import { useState, useEffect, type ChangeEvent, useCallback, useMemo } from "react"; 
import {
  Link,
  useParams,
  useLocation, 
} from "react-router-dom"; 
import Button from "../components/Button";
import SectionWrapper from "../components/SectionWrapper";
import InputField from "../components/InputField";
import axios from "axios";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../lib/firebase";
import { updateHotelProfile, createGuest, updateGuestProfile, getAllGuests, getGuestByID, getHotelProfile, getMonthlyAnalytics } from "../api/api";
import type { HotelProfile, GuestProfile, CreateGuestRequest, UpdateProfileRequest, UpdateGuestRequest } from "../types/api-types";
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);


interface CompanyData extends HotelProfile {
}

interface DashboardProps {
  view: 'overview' | 'profile' | 'guests' | 'reports' | 'billing'; 
  onLogout: () => void;
}

interface DailyAnalyticData {
  _id: string;
  guestCount: number;
  totalRevenue: number;
  paidCount: number;
  pendingCount: number;
}
interface OverallStats {
  totalGuests: number;
  totalRevenue: number;
  totalPaid: number;
  totalPending: number;
}
interface AnalyticsData {
  dailyData: DailyAnalyticData[];
  overallStats: OverallStats;
}

interface GuestChartData { date: string; guests: number; }
interface RevenueChartData { date: string; revenue: number; }


const generateMonthDates = (year: number, month: number): string[] => {
    const dates: string[] = [];
    const date = new Date(year, month, 1);
    const formatDate = (d: Date) => {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    };
    
    const targetMonth = date.getMonth();

    while (date.getMonth() === targetMonth) {
        dates.push(formatDate(date));
        date.setDate(date.getDate() + 1);
    }
    return dates;
};
interface ProfileSettingsProps {
  company: CompanyData;
  onProfileUpdate: (newProfile: CompanyData) => void;
  onLogout: () => void;
}

const BusinessProfileSettings = ({ company, onProfileUpdate }: ProfileSettingsProps) => {
    const [formData, setFormData] = useState<
      Omit<CompanyData, "appID" | "email" | "wristbandColor1" | "wristbandColor2" | "wristbandEventText" | "wristbandLogo" | "wristbandBackground" | "wristbandBackgroundPositionX" | "wristbandBackgroundPositionY"> & { logo?: string | null }
    >({
      hotel_name: company.hotel_name,
      owner_name: company.owner_name,
      industry: company.industry,
      phone_number: company.phone_number,
      address: company.address,
      logo: company.logo || null,
    });
    const [loading, setLoading] = useState(false);
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => {
      setFormData({
        hotel_name: company.hotel_name,
        owner_name: company.owner_name,
        industry: company.industry,
        phone_number: company.phone_number,
        address: company.address,
        logo: company.logo || null,
      });
    }, [company]);

    const handleChange = (
      e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
      const { name, value } = e.target;
      setFormData({
        ...formData,
        [name]: value,
      });
    };

    const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files || e.target.files.length === 0) return;
      const file = e.target.files[0];
      const validTypes = [
        "image/jpeg",
        "image/png",
        "image/svg+xml",
        "image/jpg",
      ];
      if (!validTypes.includes(file.type)) {
        setError("Please upload a valid image file (JPEG, PNG, or SVG)");
        return;
      }
      const maxSize = 10 * 1024 * 1024;
      if (file.size > maxSize) {
        setError("File size must be less than 10MB");
        return;
      }

      setUploadingLogo(true);
      setError(null);

      try {
        const timestamp = Date.now();
        const fileExtension = file.name.split(".").pop();
        const fileName = `logos/${company.appID}_${timestamp}.${fileExtension}`;
        const storageRef = ref(storage, fileName);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);

        setFormData({ ...formData, logo: downloadURL });
        setSuccess(
          'Logo uploaded successfully! Click "Update Settings" to save.'
        );
      } catch (err) {
        console.error("Error uploading logo:", err);
        setError("Failed to upload logo. Please try again.");
      } finally {
        setUploadingLogo(false);
      }
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(null);
      setLoading(true);

      const updatePayload: Record<string, any> = {};

      Object.keys(formData).forEach((key) => {
        if (key !== "appID" && key !== "email") {
          const formValue = formData[key as keyof typeof formData];
          const initialValue = company[key as keyof CompanyData];

          if (formValue !== initialValue) {
            updatePayload[key] = formValue;
          }
        }
      });

      if (Object.keys(updatePayload).length === 0) {
        setLoading(false);
        setError("No changes detected.");
        return;
      }

      try {
        const updatedProfile = await updateHotelProfile(updatePayload);
        const newCompanyData = { ...company, ...updatedProfile };

        onProfileUpdate(newCompanyData as CompanyData);
        localStorage.setItem("hotelInfo", JSON.stringify(newCompanyData));

        setSuccess("Profile updated successfully!");
      } catch (err) {
        if (axios.isAxiosError(err) && err.response) {
          let errorMessage =
            err.response.data.message ||
            "Update failed. Please check the fields.";
          if (Array.isArray(errorMessage)) {
            errorMessage = errorMessage.join(". ");
          }
          setError(errorMessage);
        } else {
          setError("An unexpected error occurred during update.");
        }
      } finally {
        setLoading(false);
      }
    };
  
    return (
        <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3 space-y-4 border-r md:pr-8">
              <h4 className="text-xl font-semibold text-gray-700">Business Info</h4>
              <p className="text-sm text-gray-500">
                Manage your primary business details and logo here.
              </p>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs font-medium text-blue-700">
                  BandAccess App ID
                </p>
                <p className="text-xl font-bold text-blue-900 tracking-wider mt-1">
                  {company.appID}
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  This ID is used for QR Code system setup.
                </p>
              </div>

              <div className="pt-4">
                <label
                  htmlFor="logo-upload"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Logo
                </label>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden border border-gray-300">
                    {uploadingLogo ? (
                      <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                    ) : formData.logo ? (
                      <img
                        src={formData.logo}
                        alt="Company Logo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                  <label
                    htmlFor="logo-upload"
                    className={`cursor-pointer text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center ${
                      uploadingLogo
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}
                  >
                    {uploadingLogo ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Logo
                      </>
                    )}
                  </label>
                  <input
                    id="logo-upload"
                    name="logo"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                    disabled={uploadingLogo}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  JPEG, PNG, or SVG (Max 10MB).
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="md:w-2/3 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Business Name"
                  name="hotel_name"
                  placeholder="e.g., Sunset Resort"
                  required
                  value={formData.hotel_name}
                  onChange={handleChange}
                />
                <InputField
                  label="Industry Type"
                  name="industry"
                  required
                  value={formData.industry}
                  onChange={handleChange}
                  options={[
                    { value: "hotel", label: "Hotel" },
                    { value: "gaming_center", label: "Gaming Center" },
                    { value: "resort", label: "Resort" },
                    { value: "other", label: "Other" },
                  ]}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Owner Name"
                  name="owner_name"
                  placeholder="John Doe"
                  required
                  value={formData.owner_name}
                  onChange={handleChange}
                />
                <InputField
                  label="Account Email"
                  name="email"
                  type="email"
                  required
                  value={company.email}
                  disabled
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              </div>

              <div className="pt-6 flex justify-between items-center">
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? "Updating Settings..." : "Update Settings"}
                </Button>
              </div>
            </form>
          </div>
    );
};
interface WristbandCustomizationSettingsProps {
  company: CompanyData;
  onProfileUpdate: (newProfile: CompanyData) => void;
}

const WristbandCustomizationSettings = ({ company, onProfileUpdate }: WristbandCustomizationSettingsProps) => {
    const initialPositionX = company.wristbandBackgroundPositionX || '50%';
    const initialPositionY = company.wristbandBackgroundPositionY || '50%';
    
    const [formData, setFormData] = useState({
        wristbandColor1: company.wristbandColor1 || '#3b82f6', 
        wristbandColor2: company.wristbandColor2 || '#10b981', 
        wristbandEventText: company.wristbandEventText || company.hotel_name,
        wristbandLogo: company.wristbandLogo || null, 
        wristbandBackground: company.wristbandBackground || null, 
        wristbandBackgroundPositionX: initialPositionX, 
        wristbandBackgroundPositionY: initialPositionY, 
    });
    
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    
    const [loading, setLoading] = useState(false);
    const [uploadingLogo, setUploadingLogo] = useState(false); 
    const [uploadingBackground, setUploadingBackground] = useState(false); 
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };
    
    const parsePercent = (val: string) => parseFloat(val.replace('%', ''));
    const clamp = (num: number, min: number, max: number) => Math.min(Math.max(num, min), max);
    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!formData.wristbandBackground) return;
        setIsDragging(true);
        setDragStart({ 
            x: e.clientX, 
            y: e.clientY 
        });
        e.preventDefault(); 
    };

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging) return;
        
        const previewRect = document.getElementById('wristband-preview')?.getBoundingClientRect();
        if (!previewRect) return;

        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        const scaleX = previewRect.width / 100;
        const scaleY = previewRect.height / 100;
        const percentChangeX = (dx / scaleX);
        const percentChangeY = (dy / scaleY);
        const currentPosX = parsePercent(formData.wristbandBackgroundPositionX);
        const currentPosY = parsePercent(formData.wristbandBackgroundPositionY);
        const newPosX = clamp(currentPosX - (percentChangeX / 10), -200, 200); 
        const newPosY = clamp(currentPosY - (percentChangeY / 10), -200, 200);
        
        setFormData(prev => ({
            ...prev,
            wristbandBackgroundPositionX: `${newPosX.toFixed(0)}%`,
            wristbandBackgroundPositionY: `${newPosY.toFixed(0)}%`,
        }));
        
        setDragStart({ x: e.clientX, y: e.clientY });

    }, [isDragging, dragStart, formData.wristbandBackgroundPositionX, formData.wristbandBackgroundPositionY]);

    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
    }, []);
    
    useEffect(() => {
        if (isDragging) {
            document.body.style.cursor = 'grabbing';
            document.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp); 
        } else {
            document.body.style.cursor = 'default';
            document.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        }
        return () => {
            document.body.style.cursor = 'default';
            document.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, handleMouseMove, handleMouseUp]);
    
    const handleWristbandLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files || e.target.files.length === 0) return;
      const file = e.target.files[0];
      const validTypes = ["image/jpeg", "image/png", "image/svg+xml", "image/jpg"];
      if (!validTypes.includes(file.type)) {
        setError("Please upload a valid image file (JPEG, PNG, or SVG) for the wristband logo.");
        return;
      }
      setUploadingLogo(true);
      setError(null);
      try {
        const timestamp = Date.now();
        const fileExtension = file.name.split(".").pop();
        const fileName = `wristband_logos/${company.appID}_${timestamp}.${fileExtension}`;
        const storageRef = ref(storage, fileName);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);

        setFormData({ ...formData, wristbandLogo: downloadURL });
        setSuccess('Wristband logo uploaded successfully! Click "Save Customization" to apply.');
      } catch (err) {
        setError("Failed to upload wristband logo. Please try again.");
      } finally {
        setUploadingLogo(false);
      }
    };
    
    const handleRemoveLogo = () => {
        if (formData.wristbandLogo) {
            setFormData({ ...formData, wristbandLogo: null });
            setSuccess("Wristband logo removed. Click 'Save Customization' to finalize.");
        }
    };
    
    const handleBackgroundUpload = async (e: ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files || e.target.files.length === 0) return;
      const file = e.target.files[0];
      const validTypes = ["image/jpeg", "image/png", "image/svg+xml", "image/jpg"];
      if (!validTypes.includes(file.type)) {
        setError("Please upload a valid image file (JPEG, PNG, or SVG) for the background pattern.");
        return;
      }

      setUploadingBackground(true);
      setError(null);

      try {
        const timestamp = Date.now();
        const fileExtension = file.name.split(".").pop();
        const fileName = `wristband_backgrounds/${company.appID}_${timestamp}.${fileExtension}`;
        const storageRef = ref(storage, fileName);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);
        setFormData({ 
            ...formData, 
            wristbandBackground: downloadURL,
            wristbandBackgroundPositionX: '50%',
            wristbandBackgroundPositionY: '50%',
        });
        setSuccess('Background pattern uploaded successfully! Position reset to center.');
      } catch (err) {
        setError("Failed to upload background pattern. Please try again.");
      } finally {
        setUploadingBackground(false);
      }
    };
    const handleRemoveBackground = () => {
        if (formData.wristbandBackground) {
            setFormData({ 
                ...formData, 
                wristbandBackground: null,
                wristbandBackgroundPositionX: '50%',
                wristbandBackgroundPositionY: '50%',
            });
            setSuccess("Background pattern removed. Click 'Save Customization' to finalize.");
        }
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setLoading(true);

        const fieldsToCompare = [
            'wristbandColor1', 
            'wristbandColor2', 
            'wristbandEventText', 
            'wristbandLogo', 
            'wristbandBackground', 
            'wristbandBackgroundPositionX', 
            'wristbandBackgroundPositionY' 
        ];
        
        const updatePayload: Record<string, any> = {};

        fieldsToCompare.forEach(key => {
            if (formData[key as keyof typeof formData] !== company[key as keyof CompanyData]) {
                updatePayload[key] = formData[key as keyof typeof formData];
            }
        });

        if (Object.keys(updatePayload).length === 0) {
            setLoading(false);
            setError("No changes detected.");
            return;
        }

        try {
            const updatedProfile = await updateHotelProfile(updatePayload);

            const newCompanyData = { ...company, ...updatedProfile };
            
            onProfileUpdate(newCompanyData as CompanyData);
            localStorage.setItem("hotelInfo", JSON.stringify(newCompanyData));

            setSuccess("Wristband settings updated successfully!");
        } catch (err) {
            console.error("Customization update failed:", err);
            setError("Failed to update customization settings.");
        } finally {
            setLoading(false);
        }
    };
    
    const eventSectionStyle: React.CSSProperties = {
        backgroundColor: formData.wristbandBackground ? 'transparent' : formData.wristbandColor1,
        borderRight: `1px solid ${formData.wristbandColor2}`,
        color: formData.wristbandBackground ? formData.wristbandColor1 : '#fff',
        padding: '5px 10px',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: '12px',
        width: '50px', 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        overflow: 'hidden',
        position: 'relative', 
        zIndex: 11,
        ...(formData.wristbandLogo ? { padding: 0 } : {})
    };
    
    const dataSectionStyle: React.CSSProperties = {
        backgroundColor: 'transparent', 
        color: '#333',
        padding: '5px 10px',
        fontSize: '10px',
        flexGrow: 1, 
        height: '100%',
        display: 'flex',
        alignItems: 'center', 
        justifyContent: 'flex-start',
        flexShrink: 0,
        zIndex: 10,
    };
    const previewContainerStyle: React.CSSProperties = {
        height: '50px', 
        width: '100%', 
        display: 'flex', 
        border: '1px solid #ccc', 
        borderRadius: '4px', 
        overflow: 'hidden',
        position: 'relative',
        backgroundSize: 'cover', 
        backgroundImage: formData.wristbandBackground ? `url(${formData.wristbandBackground})` : 'none',
        backgroundColor: formData.wristbandBackground ? 'transparent' : formData.wristbandColor1, 
        backgroundPosition: `${formData.wristbandBackgroundPositionX} ${formData.wristbandBackgroundPositionY}`,
        cursor: formData.wristbandBackground ? (isDragging ? 'grabbing' : 'grab') : 'default',
    };
    
    const qrDetailsContainerStyle: React.CSSProperties = {
        display: 'flex',
        flexGrow: 1,
        height: '100%',
        position: 'relative',
    };
    
    const guestIdPlaceholderStyle: React.CSSProperties = {
        fontSize: '10px',
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'left',
        transform: 'rotate(-90deg) translate(25px, -15px)', 
        transformOrigin: 'left top',
        position: 'absolute',
        top: '50%',
        left: '-10px',
        zIndex: 12,
        whiteSpace: 'nowrap',
        backgroundColor: '#fff', 
        padding: '1px 3px', 
        borderRadius: '2px'
    };
    
    const qrBoxStyle: React.CSSProperties = {
        width: '40px', 
        height: '40px', 
        backgroundColor: '#eee', 
        border: `1px solid ${formData.wristbandColor2}`, 
        marginRight: '8px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative', 
        zIndex: 12,
    };


    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
            {error && <div className="p-4 text-sm text-red-800 rounded-lg bg-red-50">{error}</div>}
            {success && <div className="p-4 text-sm text-green-800 rounded-lg bg-green-50">{success}</div>}
            
            <h4 className="text-xl font-semibold text-gray-700">Print Customization</h4>
            
            <div className="p-4 border border-dashed rounded-lg bg-gray-50">
                <p className="text-sm font-medium text-gray-700 mb-2">Live Wristband Preview (Approximate)</p>
                <div 
                    id="wristband-preview" 
                    style={previewContainerStyle}
                    onMouseDown={handleMouseDown}
                >
                    
                    <div style={eventSectionStyle}>
                        {formData.wristbandLogo ? (
                            <img 
                                src={formData.wristbandLogo} 
                                alt="Wristband Logo" 
                                style={{ maxHeight: '50px', maxWidth: '100%', objectFit: 'contain' }} 
                            />
                        ) : (
                            <span style={{ textTransform: 'uppercase' }}>{formData.wristbandEventText || 'EVENT PASS'}</span>
                        )}
                    </div>

                    <div style={qrDetailsContainerStyle}>
                        <div style={dataSectionStyle}>
                            <div style={guestIdPlaceholderStyle}>
                                123456
                            </div>
                            <div style={qrBoxStyle}>
                                <QrCode size={16} color="#000" />
                            </div>
                        </div>
                        <div style={{ width: '30px', height: '100%', backgroundColor: formData.wristbandColor2, flexShrink: 0 }}></div>
                    </div>
                    
                </div>
                {formData.wristbandBackground && (
                    <p className="text-xs text-blue-600 mt-2">
                        **Click and drag** the preview above to adjust the background image position.
                        Current Position: {formData.wristbandBackgroundPositionX} {formData.wristbandBackgroundPositionY}
                    </p>
                )}
                <p className="text-xs text-gray-500 mt-2">This color scheme and layout will be used on the printed pass strips.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                    label="Primary Color (Event Text Background)"
                    name="wristbandColor1"
                    type="color"
                    required
                    value={formData.wristbandColor1}
                    onChange={handleChange}
                />
                 <InputField
                    label="Secondary Color (Accent/Data Area Border)"
                    name="wristbandColor2"
                    type="color"
                    required
                    value={formData.wristbandColor2}
                    onChange={handleChange}
                />
            </div>
            
             <InputField
                label="Event/Header Text (Max 20 chars)"
                name="wristbandEventText"
                placeholder="E.g., SUMMER FESTIVAL 2026"
                required
                value={formData.wristbandEventText}
                maxLength={20}
                onChange={handleChange}
            />
            
            <div className="pt-4">
                <label
                  htmlFor="wristband-logo-upload"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Wristband Logo (Replaces Event Text)
                </label>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border border-gray-300">
                    {uploadingLogo ? (
                      <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
                    ) : formData.wristbandLogo ? (
                      <img
                        src={formData.wristbandLogo}
                        alt="Wristband Logo"
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <label
                    htmlFor="wristband-logo-upload"
                    className={`cursor-pointer text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center ${
                      uploadingLogo
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}
                  >
                    {uploadingLogo ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Logo
                      </>
                    )}
                  </label>
                  <input
                    id="wristband-logo-upload"
                    name="wristbandLogo"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleWristbandLogoUpload}
                    disabled={uploadingLogo}
                  />
                  {formData.wristbandLogo && (
                    <Button 
                        type="button" 
                        onClick={handleRemoveLogo} 
                        className="bg-red-500 hover:bg-red-600 text-xs py-2 px-3 flex items-center"
                    >
                        <Trash2 className="w-4 h-4 mr-1"/> Remove
                    </Button>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  JPEG, PNG, or SVG (Max 5MB).
                </p>
            </div>
            
            <div className="pt-4">
                <label
                  htmlFor="wristband-background-upload"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Background Pattern (Applies to entire band strip)
                </label>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border border-gray-300">
                    {uploadingBackground ? (
                      <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
                    ) : formData.wristbandBackground ? (
                      <img
                        src={formData.wristbandBackground}
                        alt="Wristband Background"
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <label
                    htmlFor="wristband-background-upload"
                    className={`cursor-pointer text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center ${
                      uploadingBackground
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}
                  >
                    {uploadingBackground ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Background
                      </>
                    )}
                  </label>
                  <input
                    id="wristband-background-upload"
                    name="wristbandBackground"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleBackgroundUpload}
                    disabled={uploadingBackground}
                  />
                  {formData.wristbandBackground && (
                    <Button 
                        type="button" 
                        onClick={handleRemoveBackground} 
                        className="bg-red-500 hover:bg-red-600 text-xs py-2 px-3 flex items-center"
                    >
                        <Trash2 className="w-4 h-4 mr-1"/> Remove
                    </Button>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  JPEG, PNG, or SVG (Max 10MB). This image will repeat/cover the band.
                </p>
            </div>


            <div className="pt-4">
                <Button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700"
                >
                    {loading ? "Saving Customization..." : "Save Customization"}
                </Button>
            </div>
        </form>
    );
};

const ProfileSettings = ({
  company,
  onProfileUpdate,
  onLogout,
}: ProfileSettingsProps) => {
    
    const [activeTab, setActiveTab] = useState<'business' | 'customization'>('business');

    const TabButton = ({ tab, label, icon: Icon }: { tab: 'business' | 'customization', label: string, icon: any }) => (
        <button
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex items-center space-x-2 py-2 px-4 text-sm font-medium rounded-t-lg transition-colors 
                ${activeTab === tab 
                    ? 'border-b-2 border-blue-600 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
        >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
        </button>
    );

    return (
        <div className="max-w-7xl mx-auto ">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Settings className="w-6 h-6 mr-2 text-blue-600" /> Account Settings
          </h3>

          <div className="border-b border-gray-200 mb-6">
            <nav className="flex space-x-4">
                <TabButton tab="business" label="Business Details" icon={Settings} />
                <TabButton tab="customization" label="Pass Customization" icon={Palette} />
            </nav>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            {activeTab === 'business' && (
                <BusinessProfileSettings 
                    company={company}
                    onProfileUpdate={onProfileUpdate}
                    onLogout={onLogout}
                />
            )}
            {activeTab === 'customization' && (
                <WristbandCustomizationSettings 
                    company={company}
                    onProfileUpdate={onProfileUpdate}
                />
            )}
          </div>
        </div>
      );
};

interface QRDisplayModalProps {
    guest: GuestProfile;
    onClose: () => void;
    company: CompanyData;
}

const QRDisplayModal = ({ guest, onClose, company }: QRDisplayModalProps) => {
    
    const eventText = company.wristbandEventText || company.hotel_name || 'EVENT PASS';
    const wristbandLogoUrl = company.wristbandLogo || null; 
    const handlePrint = () => {
        const content = document.getElementById('qr-print-content')?.innerHTML;
        
        const primaryColor = company.wristbandColor1 || '#3b82f6';
        const secondaryColor = company.wristbandColor2 || '#10b981';
        const wristbandBackgroundUrl = company.wristbandBackground || null; 
        const bgPosX = company.wristbandBackgroundPositionX || '50%';
        const bgPosY = company.wristbandBackgroundPositionY || '50%';
        const innerBgColor = wristbandBackgroundUrl ? 'transparent' : '#ffffff';
        const totalChildren = guest.type === 'team' && guest.children ? guest.children.length : 0;
        const totalFixedContentWidth = 50 + 40 + (totalChildren * 40); 
        const accentBarWidth = 250 - totalFixedContentWidth; 

        if (content) {
            const printWindow = window.open('', '', 'height=600,width=800');
            if (printWindow) {
                printWindow.document.write('<html><head><title>Print Access Passes</title>');
                printWindow.document.write('<style>');
                printWindow.document.write(`
                    /* General Print Settings */
                    @page { size: A4; margin: 10mm; }
                    body { font-family: sans-serif; margin: 0; padding: 0; background: #fff; }
                    
                    /* Custom Colors */
                    .primary-bg { background-color: ${primaryColor}; }
                    .secondary-bg { background-color: ${secondaryColor}; }
                    
                    /* Main Wristband Container (Set to a standard 250mm width) */
                    .print-section { 
                        page-break-after: always; 
                        margin-bottom: 20mm; 
                        width: 250mm; /* Fixed Width */
                        height: 25mm; /* Fixed Height */
                        border: 2px solid #333;
                        padding: 0; 
                        border-radius: 3px; 
                        display: flex; /* Ensures sections line up */
                        align-items: stretch;
                        justify-content: flex-start;
                        overflow: hidden;
                        position: relative;
                        ${!wristbandBackgroundUrl ? `
                            background: linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%);
                            -webkit-print-color-adjust: exact !important;
                            print-color-adjust: exact !important;
                        ` : ''}
                    }
                    
                    /* Background Pattern as Pseudo Element for Better Print Support */
                    ${wristbandBackgroundUrl ? `
                    .print-section::before {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        width: 250mm;
                        height: 25mm;
                        background-image: url(${wristbandBackgroundUrl});
                        background-size: cover;
                        background-position: ${bgPosX} ${bgPosY};
                        background-repeat: no-repeat;
                        z-index: 0;
                        pointer-events: none;
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                    ` : ''}
                    
                    /* Header Section (Text OR Logo) */
                    .pass-header {
                        width: 50mm; /* Fixed Width for Header */
                        height: 100%;
                        display: flex;
                        flex-direction: column; 
                        align-items: center;
                        justify-content: center;
                        font-size: 14pt;
                        font-weight: bold;
                        text-align: center;
                        text-transform: uppercase;
                        letter-spacing: 1px;
                        border-right: 1px dashed #666;
                        background-color: ${innerBgColor}; 
                        color: ${wristbandBackgroundUrl 
                            ? primaryColor 
                            : guest.type === 'team' ? '#333' : 'white'
                        }; 
                        position: relative; 
                        z-index: 3; 
                        flex-shrink: 0;
                    }
                    
                    .pass-header img { 
                        max-height: 25mm; 
                        max-width: 90%; 
                        object-fit: contain;
                        margin-bottom: 2mm; 
                    }

                    /* QR Section (Fixed Width: 40mm) */
                    .pass-qr-section {
                        width: 30mm; /* Fixed Width for QR/ID section */
                        height: 100%;
                        display: flex;
                        align-items: center;
                        justify-content: flex-end; 
                        padding: 0 5mm 0 0; 
                        border-right: 1px dashed #666;
                        background-color: ${innerBgColor}; 
                        position: relative; 
                        z-index: 2; 
                        flex-shrink: 0; 
                    }

                    .qr-image { 
                        width: 25mm; 
                        height: 25mm; 
                        margin: 0;
                        object-fit: contain;
                        background: ${wristbandBackgroundUrl ? 'transparent' : 'white'}; 
                        padding: 2px;
                        border: 1px solid ${wristbandBackgroundUrl ? primaryColor : '#ccc'};
                    }
                    
                    /* Guest ID positioning relative to QR section */
                    .pass-id-number {
                        order: 1;
                        font-size: 8pt; 
                        font-weight: bold;
                        white-space: nowrap;
                        transform: rotate(-90deg) translate(-10mm, 0); 
                        transform-origin: left top;
                        position: absolute;
                        left: -1mm; 
                        top: 50%;
                        color: ${wristbandBackgroundUrl ? primaryColor : '#333'};
                        background-color: ${wristbandBackgroundUrl ? 'transparent' : '#fff'}; 
                        padding: 1px 3px; 
                        border-radius: 2px;
                        z-index: 4; /* Ensure text is above all */
                    }
                    
                    /* Children Passes (Fixed element size) */
                    .child-pass-element {
                        height: 100%;
                        padding: 0 5px;
                        border-right: 1px dashed #aaa; 
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        align-items: center;
                        text-align: center;
                        width: 40mm; 
                        background-color: ${innerBgColor}; 
                        position: relative; 
                        z-index: 2;
                        flex-shrink: 0;
                    }
                    .child-qr { width: 15mm; height: 15mm; }
                    .child-id { font-size: 6pt; }
                    
                    /* Accent Bar at the end */
                    .accent-bar {
                        width: ${accentBarWidth}mm;
                        height: 100%;
                        background-color: ${secondaryColor};
                        position: relative;
                        z-index: 2;
                        flex-shrink: 0;
                        flex-grow: 0;
                    }
                `);
                printWindow.document.write('</style>');
                printWindow.document.write('</head><body>');
                printWindow.document.write(content);
                printWindow.document.write('</body></html>');
                printWindow.document.close();
                printWindow.print();
            }
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full z-50">
            <div className="relative top-10 mx-auto p-5 border w-11/12 md:w-3/5 shadow-lg rounded-md bg-white">
                <div className="flex justify-between items-center pb-3 border-b">
                    <h3 className="text-xl font-bold text-green-700 flex items-center">
                        <QrCode className="w-5 h-5 mr-2" /> Guest Access Pass(es)
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    <p className="font-semibold text-lg text-green-800">Guest: {guest.name} ({guest.guestID})</p>
                    {guest.type === 'team' && (
                        <p className="text-sm text-green-700">{guest.children?.length} Children Access Passes Available</p>
                    )}
                    <p className="text-sm text-green-700 mt-2">Click "Print All Access Passes" to generate the wristband strip(s).</p>
                </div>
                
                <div id="qr-print-content" className="hidden">
                    <div className="print-section">
                        <div className="pass-header">
                            {wristbandLogoUrl ? (
                                <img src={wristbandLogoUrl} alt="Wristband Logo"/>
                            ) : (
                                eventText
                            )}
                        </div>
                        
                        <div className="pass-qr-section">
                            <div className="pass-id-number">
                                {guest.guestID}
                            </div>
                            <img 
                                src={guest.qrCode} 
                                alt={`QR Code for ${guest.name}`} 
                                className="qr-image"
                            />
                        </div>
                        {guest.type === 'team' && guest.children && guest.children.length > 0 && (
                            guest.children.map((child, index) => (
                                <div key={child.childID} className="child-pass-element">
                                    <div className="pass-id-number" style={{ position: 'static', transform: 'none', textAlign: 'center', fontSize: '8pt', marginBottom: '2mm' }}>
                                        {child.childID}
                                    </div>
                                    <img
                                        src={child.qrCode}
                                        alt={`QR Code for Child ${index + 1}`}
                                        className="child-qr"
                                    />
                                </div>
                            ))
                        )}
                        
                        <div className="accent-bar"></div>
                        
                    </div>
                </div>
                
                <div className="mt-6 space-y-8">
                    <div className="border p-4 rounded-lg text-center">
                        <h4 className="text-lg font-bold text-gray-800 mb-3">Main Guest QR Code (ID: {guest.guestID})</h4>
                        {guest.qrCode ? (
                            <img 
                                src={guest.qrCode} 
                                alt="Current QR Code"
                                className="mx-auto w-48 h-48 border border-gray-300 p-2"
                            />
                        ) : (
                            <p className="text-red-500">QR Code not available.</p>
                        )}
                        <p className="mt-2 text-sm text-gray-500">Scan this code for primary access.</p>
                    </div>
                    {guest.type === 'team' && guest.children && guest.children.length > 0 && (
                        <div className="border p-4 rounded-lg bg-gray-50">
                            <h4 className="text-lg font-bold text-gray-800 mb-4">{guest.children.length} Children QR Codes</h4>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {guest.children.map((child, index) => (
                                    <div key={child.childID} className="text-center p-2 border bg-white rounded-md">
                                        <p className="text-xs font-semibold mb-1">Child {index + 1}</p>
                                        <img
                                            src={child.qrCode}
                                            alt={`QR Code for Child ${index + 1}`}
                                            className="mx-auto w-24 h-24"
                                        />
                                        <p className="text-xs text-gray-500 mt-1">{child.childID}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

               <div className="pt-6 flex justify-between">
                    <Button onClick={onClose} className="bg-blue-600 hover:bg-blue-700">
                        Done (Close)
                    </Button>
                    <Button 
                        onClick={handlePrint} 
                        className="bg-green-600 hover:bg-green-700 flex items-center"
                    >
                        <Printer className="w-5 h-5 mr-2" />
                        Print All Access Passes
                    </Button>
                </div>
            </div>
        </div>
    );
};


interface GuestFormState {
    type: 'individual' | 'team';
    name: string;
    NIC: string;
    contactNumber: string;
    noOfChildren: number;
}


interface AddGuestFormProps {
    onClose: () => void;
    onSuccess: (guest: GuestProfile) => void;
}

const initialFormState: GuestFormState = {
    type: 'individual',
    name: '',
    NIC: '',
    contactNumber: '',
    noOfChildren: 0,
};

const AddGuestForm = ({ onClose, onSuccess }: AddGuestFormProps) => {
    const [formData, setFormData] = useState<GuestFormState>(initialFormState);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'noOfChildren' ? parseInt(value) || 0 : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const payload: CreateGuestRequest = {
            type: formData.type,
            name: formData.name,
            NIC: formData.NIC,
            contactNumber: formData.contactNumber,
            paymentStatus: 'pending', 
            bill: [{ 
                event: 'Admission (Free)',
                noOfPerson: 1,
                price: 0,
            }],
        };
        
        if (formData.type === 'team') {
            payload.noOfChildren = formData.noOfChildren;
        }

        try {
            const newGuest = await createGuest(payload); 
            onSuccess(newGuest); 
        } catch (err) {
            console.error("Guest creation failed:", err);
            if (axios.isAxiosError(err) && err.response) {
                let errorMessage = err.response.data.message || "Failed to create guest.";
                if (Array.isArray(errorMessage)) {
                    errorMessage = errorMessage.join(". ");
                }
                setError(errorMessage);
            } else {
                setError("An unexpected error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-10 mx-auto p-5 border w-4/5 md:w-2/3 shadow-lg rounded-md bg-white">
                <div className="flex justify-between items-center pb-3 border-b">
                    <h3 className="text-xl font-bold text-gray-900">Register New Guest (Pending Payment)</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                
                {error && (
                    <div className="p-3 my-3 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField
                            label="Guest Type"
                            name="type"
                            required
                            value={formData.type}
                            onChange={handleChange}
                            options={[
                                { value: "individual", label: "Individual" },
                                { value: "team", label: "Team/Family" },
                            ]}
                        />
                        <InputField
                            label="Full Name"
                            name="name"
                            placeholder="John Doe"
                            required
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField
                            label="NIC/Passport Number"
                            name="NIC"
                            placeholder="e.g. 901234567V (unique)"
                            required
                            value={formData.NIC}
                            onChange={handleChange}
                        />
                        <InputField
                            label="Contact Number"
                            name="contactNumber"
                            placeholder="e.g. 07XXXXXXXX"
                            required
                            value={formData.contactNumber}
                            onChange={handleChange}
                        />
                    </div>
                    
                    {formData.type === 'team' && (
                        <InputField
                            label="Number of Children (Team/Family)"
                            name="noOfChildren"
                            type="number"
                            value={formData.noOfChildren.toString()}
                            onChange={handleChange}
                        />
                    )}
                    
                    <div className="pt-4 flex justify-end space-x-3">
                        <Button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-500 hover:bg-gray-600"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            {loading ? "Registering Guest..." : "Register Guest (Pending Payment)"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};


interface EditGuestFormProps {
    guest: GuestProfile;
    onClose: () => void;
    onSuccess: (guest: GuestProfile) => void;
}

const getInitialFormState = (guest: GuestProfile): GuestFormState => ({
    type: guest.type,
    name: guest.name,
    NIC: guest.NIC,
    contactNumber: guest.contactNumber,
    noOfChildren: guest.noOfChildren || 0,
});

const EditGuestForm = ({ guest, onClose, onSuccess }: EditGuestFormProps) => {
    const [formData, setFormData] = useState<GuestFormState>(
        getInitialFormState(guest)
    );
    const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid'>(guest.paymentStatus); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'noOfChildren' ? parseInt(value) || 0 : value,
        }));
    };
    
    const handleStatusChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { 
        setPaymentStatus(e.target.value as 'pending' | 'paid');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const updatePayload: UpdateGuestRequest = {};
        let changesDetected = false;
        (Object.keys(formData) as Array<keyof GuestFormState>).forEach(key => {
            let formValue = formData[key];
            let initialValue = guest[key as keyof GuestProfile];

            if (key === 'noOfChildren') {
                formValue = Number(formValue); 
                initialValue = guest.noOfChildren || 0;
            }

            if (formValue !== initialValue) {
                updatePayload[key as keyof UpdateGuestRequest] = formValue as any;
                changesDetected = true;
            }
        });
        
        if (paymentStatus !== guest.paymentStatus) {
            updatePayload.paymentStatus = paymentStatus;
            changesDetected = true;
        }


        if (!changesDetected) {
            setLoading(false);
            setError("No changes detected.");
            return;
        }

        try {
            const updatedGuest = await updateGuestProfile(guest.guestID, updatePayload); 
            onSuccess(updatedGuest); 
        } catch (err) {
            console.error("Guest update failed:", err);
            if (axios.isAxiosError(err) && err.response) {
                let errorMessage = err.response.data.message || "Failed to update guest.";
                if (Array.isArray(errorMessage)) {
                    errorMessage = errorMessage.join(". ");
                }
                setError(errorMessage);
            } else {
                setError("An unexpected error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-10 mx-auto p-5 border w-4/5 md:w-2/3 shadow-lg rounded-md bg-white">
                <div className="flex justify-between items-center pb-3 border-b">
                    <h3 className="text-xl font-bold text-gray-900">
                        Edit Guest: {guest.name} ({guest.guestID})
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                
                {error && (
                    <div className="p-3 my-3 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
                        {error}
                    </div>
                )}
                
                <div className="my-4 text-center p-4 border rounded-lg bg-gray-50">
                    <h4 className="text-md font-semibold text-gray-700 mb-2">Current Main QR Code</h4>
                    {guest.qrCode ? (
                        <img 
                            src={guest.qrCode} 
                            alt="Current QR Code"
                            className="mx-auto w-24 h-24"
                        />
                    ) : (
                        <p className="text-red-500">QR Code not available.</p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">Updates to Name, NIC, or Contact will regenerate this QR.</p>
                </div>
                {guest.type === 'team' && guest.children && guest.children.length > 0 && (
                        <div className="border p-4 rounded-lg bg-gray-50">
                            <h4 className="text-lg font-bold text-gray-800 mb-4">{guest.children.length} Children QR Codes</h4>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {guest.children.map((child, index) => (
                                    <div key={child.childID} className="text-center p-2 border bg-white rounded-md">
                                        <p className="text-xs font-semibold mb-1">Child {index + 1}</p>
                                        <img
                                            src={child.qrCode}
                                            alt={`QR Code for Child ${index + 1}`}
                                            className="mx-auto w-24 h-24"
                                        />
                                        <p className="text-xs text-gray-500 mt-1">{child.childID}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField
                            label="Guest Type"
                            name="type"
                            required
                            value={formData.type}
                            onChange={handleChange}
                            options={[
                                { value: "individual", label: "Individual" },
                                { value: "team", label: "Team/Family" },
                            ]}
                        />
                        <InputField
                            label="Full Name"
                            name="name"
                            placeholder="John Doe"
                            required
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField
                            label="NIC/Passport Number"
                            name="NIC"
                            placeholder="e.g. 901234567V (unique)"
                            required
                            value={formData.NIC}
                            onChange={handleChange}
                        />
                        <InputField
                            label="Contact Number"
                            name="contactNumber"
                            placeholder="e.g. 07XXXXXXXX"
                            required
                            value={formData.contactNumber}
                            onChange={handleChange}
                        />
                    </div>
                    
                    {formData.type === 'team' && (
                        <InputField
                            label="Number of Children (Team/Family)"
                            name="noOfChildren"
                            type="number"
                            value={formData.noOfChildren.toString()}
                            onChange={handleChange}
                           
                        />
                    )}
                    
                    <InputField
                        label="Payment Status"
                        name="paymentStatus"
                        required
                        value={paymentStatus}
                        onChange={handleStatusChange} 
                        options={[
                            { value: "pending", label: "Pending" },
                            { value: "paid", label: "Paid (Access Granted)" },
                        ]}
                        
                    />

                    <div className="pt-4 flex justify-end space-x-3">
                        <Button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-500 hover:bg-gray-600"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            {loading ? "Updating Guest..." : "Update Guest Details"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const GuestsManagement = ({ company }: { company: CompanyData }) => {
    const [guests, setGuests] = useState<GuestProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false); 
    const [newGuestQR, setNewGuestQR] = useState<GuestProfile | null>(null); 
    const [guestToEdit, setGuestToEdit] = useState<GuestProfile | null>(null); 
    const [fetchingGuest, setFetchingGuest] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const fetchGuests = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const guestsData = await getAllGuests(); 
            setGuests(guestsData);
        } catch (e) {
            console.error("Failed to fetch guests:", e);
            setError("Failed to load guests data. Please ensure the backend is running and you are authorized.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchGuests();
    }, [fetchGuests]);
    
    const handleGuestCreated = (guest: GuestProfile) => {
        setNewGuestQR(guest); 
        setShowForm(false);
        fetchGuests(); 
    };
    
    const handleGuestUpdated = (guest: GuestProfile) => {
        setGuestToEdit(null); 
        setNewGuestQR(guest); 
        fetchGuests(); 
    };
    
    const handleEditClick = async (guestID: string) => {
        setFetchingGuest(true);
        setError(null);
        try {
            const guestData = await getGuestByID(guestID);
            setGuestToEdit(guestData); 
        } catch (e) {
            console.error("Failed to fetch guest for edit:", e);
            setError("Failed to load guest details for editing.");
        } finally {
            setFetchingGuest(false);
        }
    };
    
    const handlePrintClick = async (guestID: string) => {
        setFetchingGuest(true);
        setError(null);
        try {
            const guestData = await getGuestByID(guestID);
            setNewGuestQR(guestData);
        } catch (e) {
            console.error("Failed to fetch guest for printing:", e);
            setError("Failed to load guest details for printing.");
        } finally {
            setFetchingGuest(false);
        }
    };

    
    const filteredGuests = useMemo(() => {
        if (!searchQuery) {
            return guests;
        }
        const lowerCaseQuery = searchQuery.toLowerCase();
        return guests.filter(guest => 
            guest.guestID.toLowerCase().includes(lowerCaseQuery) ||
            guest.NIC.toLowerCase().includes(lowerCaseQuery)
        );
    }, [guests, searchQuery]);


    return (
        <div className="max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                    <List className="w-6 h-6 mr-2 text-blue-600" /> Guest Management
                </h3>
                
                <Button 
                    onClick={() => {
                        setShowForm(true);
                        setNewGuestQR(null); 
                    }}
                    className="bg-green-600 hover:bg-green-700 disabled:opacity-50"
                    disabled={showForm || fetchingGuest}
                >
                    + Add New Guest
                </Button>
            </header>
            
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by Guest ID or NIC..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full md:w-1/3 p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                />
            </div>

            {error && (
                <div
                    className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50"
                    role="alert"
                >
                    {error}
                </div>
            )}
            
            {showForm && (
                <AddGuestForm 
                    onClose={() => setShowForm(false)} 
                    onSuccess={handleGuestCreated}
                />
            )}

            {newGuestQR && (
                <QRDisplayModal 
                    guest={newGuestQR} 
                    onClose={() => setNewGuestQR(null)} 
                    company={company} 
                />
            )}

            {guestToEdit && (
                <EditGuestForm
                    guest={guestToEdit}
                    onClose={() => setGuestToEdit(null)}
                    onSuccess={handleGuestUpdated}
                />
            )}

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                {loading || fetchingGuest ? (
                    <div className="flex justify-center items-center py-10">
                        <Loader2 className="w-6 h-6 mr-2 animate-spin text-blue-500" />
                        <p className="text-gray-600">{loading ? "Loading guests..." : "Fetching guest details..."}</p>
                    </div>
                ) : (
                    <>
                        <p className="text-lg font-medium text-gray-700 mb-4">
                            Total Guests: <span className="font-bold text-blue-600">{guests.length}</span>
                            {searchQuery && (
                                <span className="ml-4 text-sm text-gray-500">
                                    (Showing {filteredGuests.length} result(s) for "{searchQuery}")
                                </span>
                            )}
                        </p>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name / ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Bill</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredGuests.map((guest) => (
                                        <tr key={guest.guestID}>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">{guest.name}</div>
                                                <div className="text-xs text-gray-500">{guest.guestID}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{guest.type}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{guest.contactNumber}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                                LKR {guest.total.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                    guest.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {guest.paymentStatus}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex space-x-3">
                                                <button 
                                                    onClick={() => handlePrintClick(guest.guestID)} 
                                                    className="text-green-600 hover:text-green-900 flex items-center text-xs"
                                                    title="Print QR Pass(es)"
                                                >
                                                    <Printer className="w-4 h-4 mr-1" /> Print
                                                </button>
                                                <button 
                                                    onClick={() => handleEditClick(guest.guestID)} 
                                                    className="text-blue-600 hover:text-blue-900 text-xs"
                                                >
                                                    View/Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon: Icon, color }: { title: string, value: string, icon: any, color: string }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <div className="flex items-center justify-between">
            <p className="text-lg font-medium text-gray-500">{title}</p>
            <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <p className="text-4xl font-bold text-gray-900 mt-2">{value}</p>
    </div>
);

const ChartSection = <T extends Record<string, any>>({ 
    title, 
    data, 
    dataKey, 
    unit, 
    lineColor,
    fillColor 
}: { 
    title: string, 
    data: T[], 
    dataKey: keyof T,
    unit: string, 
    lineColor: string,
    fillColor: string
}) => {
    
    const chartLabels = data.map(item => item.date.substring(5)); 
    const chartValues = data.map(item => item[dataKey] as number);

    const chartData = {
        labels: chartLabels,
        datasets: [
            {
                label: unit,
                data: chartValues,
                borderColor: lineColor,
                backgroundColor: fillColor,
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 8,
                pointBackgroundColor: lineColor,
                borderWidth: 3,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false, 
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: false,
            },
            tooltip: {
                callbacks: {
                    label: function(context: any) {
                        return `${context.dataset.label}: ${unit === 'LKR' ? 'LKR ' : ''}${context.parsed.y.toLocaleString()}`;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    display: false,
                },
                title: {
                    display: true,
                    text: 'Date (MM-DD)',
                    font: { weight: 'bold' as const } 
                }
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: '#e5e7eb',
                },
                title: {
                    display: true,
                    text: unit === 'LKR' ? 'Revenue (LKR)' : 'Guest Count',
                    font: { weight: 'bold' as const } 
                }
            }
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h4 className="text-xl font-bold text-gray-900 mb-6">{title}</h4>
            <div className="h-96">
                <Line data={chartData} options={options} />
            </div>
        </div>
    );
};

const ReportsAnalytics = () => {
    const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAnalytics = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getMonthlyAnalytics();
            setAnalyticsData(data);
        } catch (e) {
            console.error("Failed to fetch analytics:", e);
            setError("Failed to load analytics data. Check VITE_BACKEND_URL configuration and API availability.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAnalytics();
    }, [fetchAnalytics]);

    const now = new Date();
    const currentMonthIndex = now.getMonth();
    const currentYear = now.getFullYear();
    const currentMonthName = now.toLocaleString('default', { month: 'long', year: 'numeric' });
    const fullDateRange = generateMonthDates(currentYear, currentMonthIndex);
    const apiDataMap = new Map(analyticsData?.dailyData.map(d => [d._id, d]));
    const dailyGuestData: GuestChartData[] = fullDateRange.map(dateKey => {
        const apiData = apiDataMap.get(dateKey);
        return {
            date: dateKey,
            guests: apiData ? apiData.guestCount : 0, 
        };
    });
    
    const dailyRevenueData: RevenueChartData[] = fullDateRange.map(dateKey => {
        const apiData = apiDataMap.get(dateKey);
        return {
            date: dateKey, // YYYY-MM-DD
            revenue: apiData ? apiData.totalRevenue : 0, 
        };
    });


    if (loading) {
        return (
            <div className="flex justify-center items-center py-10">
                <Loader2 className="w-6 h-6 mr-2 animate-spin text-blue-500" />
                <p className="text-gray-600">Loading monthly analytics...</p>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="p-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
                {error}
            </div>
        );
    }

    if (!analyticsData) {
        return (
            <div className="p-6 bg-yellow-50 rounded-xl shadow-lg border border-yellow-200 text-center">
                <h3 className="text-xl font-bold text-yellow-800">No Data Available</h3>
                <p className="text-yellow-700 mt-2">Could not fetch data for {currentMonthName}.</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-10">
            <header className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                    <TrendingUp className="w-6 h-6 mr-2 text-blue-600" /> Monthly Analytics for {currentMonthName}
                </h3>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard 
                    title="Total Guests" 
                    value={analyticsData.overallStats.totalGuests.toLocaleString()} 
                    icon={Users} 
                    color="text-blue-600"
                />
                <StatCard 
                    title="Total Revenue (LKR)" 
                    value={analyticsData.overallStats.totalRevenue.toFixed(2).toLocaleString()} 
                    icon={DollarSign} 
                    color="text-green-600"
                />
                <StatCard 
                    title="Paid Registrations" 
                    value={analyticsData.overallStats.totalPaid.toLocaleString()} 
                    icon={CheckCircle} 
                    color="text-emerald-600"
                />
                <StatCard 
                    title="Pending Payments" 
                    value={analyticsData.overallStats.totalPending.toLocaleString()} 
                    icon={Clock} 
                    color="text-yellow-600"
                />
            </div>
            
            <ChartSection<GuestChartData>
                title="Daily Guest Registration Count"
                data={dailyGuestData}
                dataKey="guests"
                unit="Guests"
                lineColor="rgb(59, 130, 246)" 
                fillColor="rgba(59, 130, 246, 0.1)"
            />

            /* Chart Container: Revenue */
            <ChartSection<RevenueChartData>
                title="Daily Revenue Trend (LKR)"
                data={dailyRevenueData}
                dataKey="revenue"
                unit="LKR"
                lineColor="rgb(16, 185, 129)" 
                fillColor="rgba(16, 185, 129, 0.1)" 
            />

        </div>
    );
};

interface ViewBillModalProps {
    guest: GuestProfile;
    onClose: () => void;
    onPaymentSuccess: (updatedGuest: GuestProfile) => void;
}

const ViewBillModal = ({ guest, onClose, onPaymentSuccess }: ViewBillModalProps) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleMarkAsPaid = async () => {
        if (guest.paymentStatus === 'paid') return;
        
        setLoading(true);
        setError(null);

        const updatePayload: UpdateGuestRequest = {
            paymentStatus: 'paid',
        };

        try {
            const updatedGuest = await updateGuestProfile(guest.guestID, updatePayload); 
            onPaymentSuccess(updatedGuest); 
        } catch (err) {
            console.error("Payment update failed:", err);
            if (axios.isAxiosError(err) && err.response) {
                let errorMessage = err.response.data.message || "Failed to mark payment as paid.";
                if (Array.isArray(errorMessage)) {
                    errorMessage = errorMessage.join(". ");
                }
                setError(errorMessage);
            } else {
                setError("An unexpected error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };
    
    const StatusChip = ({ status }: { status: 'pending' | 'paid' }) => (
        <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${
            status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
            {status.toUpperCase()}
        </span>
    );
    
    const isPaid = guest.paymentStatus === 'paid';

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full z-50">
            <div className="relative top-10 mx-auto p-8 border w-11/12 md:w-3/5 shadow-2xl rounded-lg bg-white">
                <div className="flex justify-between items-center pb-4 border-b">
                    <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                        <ClipboardList className="w-6 h-6 mr-2 text-blue-600" /> Guest Bill & Payment
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {error && (
                    <div className="p-4 my-4 text-sm text-red-800 rounded-lg bg-red-50" role="alert">
                        {error}
                    </div>
                )}
                
                <div className="mt-4 p-4 border rounded-lg bg-blue-50">
                    <p className="text-xl font-bold text-blue-900">{guest.name}</p>
                    <p className="text-sm text-blue-700">Guest ID: {guest.guestID} | NIC: {guest.NIC}</p>
                    <div className="flex items-center space-x-2 mt-2">
                        <p className="font-semibold text-md text-blue-800">Status:</p>
                        <StatusChip status={guest.paymentStatus} />
                    </div>
                </div>

                <div className="mt-6">
                    <h4 className="text-lg font-semibold text-gray-700 mb-3">Bill Details</h4>
                    <div className="overflow-x-auto border rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item/Event</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Persons</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Price (LKR)</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {guest.bill.map((item, index) => (
                                    <tr key={index}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.event}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-500">{item.noOfPerson}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-gray-900">
                                            LKR {item.price.toFixed(2).toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                                <tr className="bg-gray-100 font-bold">
                                    <td className="px-6 py-4 text-left text-base text-gray-900" colSpan={2}>TOTAL</td>
                                    <td className="px-6 py-4 text-right text-base text-gray-900">
                                        LKR {guest.total.toFixed(2).toLocaleString()}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="pt-6 flex justify-between items-center border-t mt-6">
                    <Button onClick={onClose} className="bg-gray-500 hover:bg-gray-600">
                        Close
                    </Button>
                    <Button
                        onClick={handleMarkAsPaid}
                        disabled={isPaid || loading}
                        className={`
                            ${isPaid ? 'bg-green-700 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} 
                            flex items-center
                        `}
                    >
                        {loading ? (
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        ) : isPaid ? (
                            <>
                                <CheckCircle className="w-5 h-5 mr-2" /> Payment Paid
                            </>
                        ) : (
                            <>
                                <DollarSign className="w-5 h-5 mr-2" /> Mark as Paid
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
};



const BillingManagement = () => {
    const [guests, setGuests] = useState<GuestProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [billModalGuest, setBillModalGuest] = useState<GuestProfile | null>(null);
    const [scanIdQuery, setScanIdQuery] = useState('');
    const [scanLoading, setScanLoading] = useState(false);
    const [scanError, setScanError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'paid'>('pending');
    const fetchGuests = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const guestsData = await getAllGuests(); 
            setGuests(guestsData);
        } catch (e) {
            console.error("Failed to fetch guests:", e);
            setError("Failed to load guests data. Please ensure the backend is running and you are authorized.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchGuests();
    }, [fetchGuests]);
    
    const handleBillView = (guest: GuestProfile) => {
        setBillModalGuest(guest); 
        setScanIdQuery(''); 
        setScanError(null);
    };
    
    const handlePaymentSuccess = (updatedGuest: GuestProfile) => {
        setBillModalGuest(null); 
        setGuests(prevGuests => prevGuests.map(g => g.guestID === updatedGuest.guestID ? updatedGuest : g));
        alert(`Payment for ${updatedGuest.name} (${updatedGuest.guestID}) marked as PAID!`);
    };
    
    const handleScanSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setScanLoading(true);
        setScanError(null);
        
        const query = scanIdQuery.trim();
        if (!query) {
            setScanError("Please enter a Guest ID, NIC, or Child ID to scan.");
            setScanLoading(false);
            return;
        }

        try {
            let guest = await getGuestByID(query);
            handleBillView(guest);
            
        } catch (e: any) {
            if (e.response && e.response.status === 404) {
                try {
                    const guest = await axios.get<GuestProfile>(`/guests/child/${query}`, {
                        headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` },
                        baseURL: 'http://localhost:8080', 
                    });
                    handleBillView(guest.data);

                } catch (e: any) {
                    console.error("Scan/Search failed:", e);
                    setScanError("Guest or Child ID not found. Please check the ID or contact the guest.");
                }
            } else {
                console.error("Scan/Search failed:", e);
                setScanError("An error occurred during search. Try again.");
            }
        } finally {
            setScanLoading(false);
        }
    };
    
    const filteredGuests = useMemo(() => {
        let currentGuests = guests;

        if (filterStatus !== 'all') {
            currentGuests = currentGuests.filter(guest => guest.paymentStatus === filterStatus);
        }

        if (searchQuery) {
            const lowerCaseQuery = searchQuery.toLowerCase();
            currentGuests = currentGuests.filter(guest => 
                guest.guestID.toLowerCase().includes(lowerCaseQuery) ||
                guest.NIC.toLowerCase().includes(lowerCaseQuery)
            );
        }
        
        return currentGuests.sort((a, b) => b.total - a.total);
    }, [guests, searchQuery, filterStatus]);


    const totalPendingRevenue = useMemo(() => {
        return guests.filter(g => g.paymentStatus === 'pending')
                      .reduce((sum, g) => sum + g.total, 0);
    }, [guests]);


  function handlePrintClick(guestID: string): void {
    throw new Error("Function not implemented.");
  }

  function handleEditClick(guestID: string): void {
    throw new Error("Function not implemented.");
  }

    return (
        <div className="max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                    <DollarSign className="w-6 h-6 mr-2 text-blue-600" /> Billing Management
                </h3>
            </header>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-6">
                <h4 className="text-xl font-bold text-gray-700 mb-4 flex items-center">
                    <QrCode className="w-5 h-5 mr-2" /> Scan QR to Pay / View Bill
                </h4>
                
                <form onSubmit={handleScanSearch} className="flex space-x-3">
                    <input
                        type="text"
                        placeholder="Enter Guest ID, NIC, or Child ID"
                        value={scanIdQuery}
                        onChange={(e) => setScanIdQuery(e.target.value)}
                        className="flex-grow p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                        disabled={scanLoading}
                    />
                    <Button
                        type="submit"
                        disabled={scanLoading}
                        className="bg-blue-600 hover:bg-blue-700 flex items-center"
                    >
                        {scanLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                Searching...
                            </>
                        ) : (
                            <>
                                <Search className="w-5 h-5 mr-2" />
                                Search/Scan
                            </>
                        )}
                    </Button>
                </form>
                {scanError && (
                    <p className="mt-3 text-sm text-red-600 flex items-center">
                        <X className="w-4 h-4 mr-1" /> {scanError}
                    </p>
                )}
            </div>

            <div className="bg-yellow-50 p-6 rounded-xl shadow-lg border border-yellow-200 mb-6">
                <div className="flex items-center justify-between">
                    <p className="text-xl font-medium text-yellow-800">
                        Total **Pending** Revenue
                    </p>
                    <Clock className="w-7 h-7 text-yellow-600" />
                </div>
                <p className="text-4xl font-bold text-yellow-900 mt-2">
                    LKR {totalPendingRevenue.toFixed(2).toLocaleString()}
                </p>
            </div>

            {error && (
                <div
                    className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50"
                    role="alert"
                >
                    {error}
                </div>
            )}
            
            {billModalGuest && (
                <ViewBillModal 
                    guest={billModalGuest} 
                    onClose={() => setBillModalGuest(null)}
                    onPaymentSuccess={handlePaymentSuccess}
                />
            )}


            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h4 className="text-xl font-bold text-gray-700 mb-4">Guest Bills Table</h4>
                
                <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4 mb-6">
                    <input
                        type="text"
                        placeholder="Filter by Guest ID or NIC..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-grow p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                    />
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as 'all' | 'pending' | 'paid')}
                        className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white"
                    >
                        <option value="all">All Statuses</option>
                        <option value="pending">Pending Only</option>
                        <option value="paid">Paid Only</option>
                    </select>
                </div>


                {loading ? (
                    <div className="flex justify-center items-center py-10">
                        <Loader2 className="w-6 h-6 mr-2 animate-spin text-blue-500" />
                        <p className="text-gray-600">Loading bill data...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name / ID</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Bill</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredGuests.map((guest) => (
                                    <tr key={guest.guestID}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{guest.name}</div>
                                            <div className="text-xs text-gray-500">{guest.guestID}</div>
                                        </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{guest.type}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{guest.contactNumber}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                                LKR {guest.total.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                    guest.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {guest.paymentStatus}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex space-x-3">
                                                <button 
                                                    onClick={() => handlePrintClick(guest.guestID)} 
                                                    className="text-green-600 hover:text-green-900 flex items-center text-xs"
                                                    title="Print QR Pass(es)"
                                                >
                                                    <Printer className="w-4 h-4 mr-1" /> Print
                                                </button>
                                                <button 
                                                    onClick={() => handleEditClick(guest.guestID)} 
                                                    className="text-blue-600 hover:text-blue-900 text-xs"
                                                >
                                                    View/Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                )}
            </div>
        </div>
    );
};



export default function Dashboard({ view, onLogout }: DashboardProps) { 
  const [company, setCompany] = useState<CompanyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<OverallStats | null>(null);
  const [dailyData, setDailyData] = useState<DailyAnalyticData[] | null>(null); 
  const [analyticsLoading, setAnalyticsLoading] = useState(true); 

  const { hotelName } = useParams(); 
  const location = useLocation();

  const currentView = view; 
  const dailyGuestDataForOverview: GuestChartData[] = useMemo(() => {
    if (!dailyData) return [];
    
    const now = new Date();
    const currentMonthIndex = now.getMonth(); 
    const currentYear = now.getFullYear();
    const fullDateRange = generateMonthDates(currentYear, currentMonthIndex); 
    const apiDataMap = new Map(dailyData.map(d => [d._id, d]));
    const totalDays = fullDateRange.length;
    const startIndex = Math.max(0, totalDays - 14); 
    const endIndex = Math.max(0, totalDays - 7);    
    const previousSevenDays = fullDateRange.slice(startIndex, endIndex);
    
    return previousSevenDays.map(dateKey => {
        const apiData = apiDataMap.get(dateKey);
        return {
            date: dateKey, 
            guests: apiData ? apiData.guestCount : 0, 
        };
    });
  }, [dailyData]);


  const handleProfileUpdate = useCallback((newProfile: CompanyData) => {
    setCompany(newProfile);
  }, []);
  
  const fetchAnalyticsData = useCallback(async () => {
    setAnalyticsLoading(true);
    try {
        const data: AnalyticsData = await getMonthlyAnalytics();
        setAnalytics(data.overallStats);
        setDailyData(data.dailyData);
    } catch (e) {
        console.error("Failed to fetch analytics for overview:", e);
        setAnalytics(null); 
        setDailyData(null);
    } finally {
        setAnalyticsLoading(false);
    }
  }, []);


  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const profileData = await getHotelProfile();
      setCompany(profileData as CompanyData);
      localStorage.setItem("hotelInfo", JSON.stringify(profileData));
    } catch (e) {
      console.error("Failed to fetch hotel profile:", e);
      onLogout(); 
    } finally {
      setLoading(false);
    }
  }, [onLogout]); 

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      onLogout(); 
      return;
    }

    fetchProfile();
    fetchAnalyticsData();
  }, [onLogout, fetchProfile, fetchAnalyticsData]); 

  if (loading) {
    return (
      <SectionWrapper className="pt-32 min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading Dashboard...</p>
      </SectionWrapper>
    );
  }

  if (!company) {
    return null;
  }

  const { hotel_name, email, logo, appID } = company;

  const renderMainContent = () => {
    if (currentView === "profile") {
      return (
        <ProfileSettings
          company={company}
          onProfileUpdate={handleProfileUpdate}
          onLogout={onLogout}
        />
      );
    }
    
    if (currentView === "guests") { 
        return <GuestsManagement company={company} />;
    }
    
    if (currentView === "reports") { 
        return <ReportsAnalytics />;
    }
    
    if (currentView === "billing") { 
        return <BillingManagement />;
    }

    return (
      <>
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Welcome, {hotel_name}! 👋
            </h2>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-sm text-gray-500">App ID:</span>
              <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                {appID}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {logo && (
              <img
                src={logo}
                alt="Logo"
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
              />
            )}
            <div className="text-right">
              <p className="text-sm font-medium text-gray-700">{hotel_name}</p>
              <p className="text-xs text-gray-500">{email}</p>
            </div>
          </div>
        </header>
        
        {analyticsLoading ? (
            <div className="flex items-center justify-center py-10">
                <Loader2 className="w-6 h-6 mr-2 animate-spin text-blue-500" />
                <p className="text-gray-600">Loading metrics...</p>
            </div>
        ) : (
            <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-medium text-gray-500">
                                Total Guests (This Month)
                            </p>
                            <Users className="w-6 h-6 text-blue-500" />
                        </div>
                        <p className="text-4xl font-bold text-gray-900 mt-2">
                            {analytics?.totalGuests.toLocaleString() || '0'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            Total registrations so far
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-medium text-gray-500">Total Revenue (LKR)</p>
                            <DollarSign className="w-6 h-6 text-green-500" />
                        </div>
                        <p className="text-4xl font-bold text-gray-900 mt-2">
                            {analytics?.totalRevenue.toFixed(2).toLocaleString() || '0.00'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            Revenue generated this month
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-medium text-gray-500">Paid Registrations</p>
                            <CheckCircle className="w-6 h-6 text-emerald-500" />
                        </div>
                        <p className="text-4xl font-bold text-gray-900 mt-2">
                            {analytics?.totalPaid.toLocaleString() || '0'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            Guests marked as paid
                        </p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-medium text-gray-500">Pending Payments</p>
                            <Clock className="w-6 h-6 text-yellow-500" />
                        </div>
                        <p className="text-4xl font-bold text-gray-900 mt-2">
                            {analytics?.totalPending.toLocaleString() || '0'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            Guests with pending status
                        </p>
                    </div>
                </div>
                
                {dailyGuestDataForOverview.length > 0 && (
                     <ChartSection<GuestChartData>
                        title="Daily Guest Trend (Previous 7 Days)"
                        data={dailyGuestDataForOverview}
                        dataKey="guests"
                        unit="Guests"
                        lineColor="rgb(59, 130, 246)" 
                        fillColor="rgba(59, 130, 246, 0.1)" 
                    />
                )}
            </>
        )}
      </>
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-white shadow-xl p-6 flex flex-col justify-between border-r border-gray-200">
        <div>
          <Link
            to="/" 
            className="flex items-center space-x-2 group mb-5"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">
              BandAccess
            </span>
          </Link>
          <nav className="space-y-2">
            {[
              {
                icon: Home,
                label: "Overview",
                id: "overview",
                path: `/${hotelName}/dashboard`,
              }, 
              {
                icon: User,
                label: "Profile",
                id: "profile",
                path: `/${hotelName}/dashboard/profile`,
              }, 
              { 
                icon: Users, 
                label: "Guests", 
                id: "guests", 
                path: `/${hotelName}/dashboard/guests`
              }, 
              { 
                icon: ClipboardList,
                label: "Billing", 
                id: "billing", 
                path: `/${hotelName}/dashboard/billing`
              },
              { 
                icon: TrendingUp, 
                label: "Reports", 
                id: "reports", 
                path: `/${hotelName}/dashboard/reports` 
              },
            ].map((item) => (
              <Link 
                key={item.id}
                to={item.path !== "#" ? item.path : location.pathname} 
                className={`w-full text-left flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                  currentView === item.id 
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-800"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8">
          <Button
            onClick={onLogout} 
            className="w-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center space-x-2"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      <main className="flex-1 p-10">
        <div className="max-w-7xl mx-auto">{renderMainContent()}</div>
      </main>
    </div>
  );
}