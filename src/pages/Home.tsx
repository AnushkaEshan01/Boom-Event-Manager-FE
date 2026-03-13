import {
  ArrowRight,
  Smartphone,
  Scan,
  CreditCard,
  CheckCircle,
  Hotel,
  Gamepad2,
  Calendar,
  Waves,
  Shield,
  Zap,
  BarChart3,
  Users,
  Clock,
  Wifi,
  Bell,
  DollarSign,
} from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import SectionWrapper from "../components/SectionWrapper";
import { useNavigate } from "react-router-dom";
import IphoneModel from "../components/IphoneModel";

export default function Home() {
  const navigate = useNavigate();
  const features = [
    {
      icon: Scan,
      title: "QR Wristband Management",
      description: "Issue secure QR wristbands to guests for seamless facility access and billing tracking.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Shield,
      title: "Secure Access Control",
      description: "Control who can access which facilities with role-based permissions and real-time validation.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: DollarSign,
      title: "Consolidated Billing",
      description: "All charges automatically tracked and consolidated into a single checkout bill.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Bell,
      title: "Real-time Notifications",
      description: "Instant alerts for charges, facility access, and billing updates.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Comprehensive reports on facility usage, revenue, and guest behavior.",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: Wifi,
      title: "Offline Support",
      description: "Scan and process transactions even without internet connectivity.",
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      icon: Zap,
      title: "Dynamic Pricing",
      description: "Set time-based pricing, discounts, and promotional rules with ease.",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: Users,
      title: "Multi-facility Management",
      description: "Manage multiple locations and facilities from a single dashboard.",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: Clock,
      title: "Instant Checkouts",
      description: "Guests check out instantly with all charges pre-calculated and ready.",
      gradient: "from-violet-500 to-purple-500",
    },
  ];

  const useCases = [
    {
      icon: Hotel,
      title: "Hotels & Resorts",
      description: "Manage pool access, spa services, room service, and amenities with single wristband billing.",
    },
    {
      icon: Gamepad2,
      title: "Gaming Centers",
      description: "Track game sessions, food orders, and equipment rentals automatically.",
    },
    {
      icon: Calendar,
      title: "Event Venues",
      description: "Handle multi-day events with zone access, food/drink tracking, and merchandise sales.",
    },
    {
      icon: Waves,
      title: "Water Parks",
      description: "Cashless experience for food, lockers, photos, and premium attractions.",
    },
  ];

  const howItWorksSteps = [
    {
      number: 1,
      icon: Scan,
      title: "Issue Wristband",
      description: "Guest receives QR wristband at check-in",
      startCol: "col-start-1",
    },
    {
      number: 2,
      icon: Smartphone,
      title: "Scan at Facility",
      description: "Staff scans band to grant access",
      startCol: "col-start-3",
    },
    {
      number: 3,
      icon: CreditCard,
      title: "Charges Added",
      description: "Automatic billing for each service",
      startCol: "col-start-2",
    },
    {
      number: 4,
      icon: CheckCircle,
      title: "Single Checkout",
      description: "Pay everything at once",
      startCol: "col-start-4",
    },
  ];

  const Connector = ({ isLast }: { isLast: boolean }) => {
    if (isLast) return null;
    
    return (
      <div className="absolute hidden lg:block z-0 pointer-events-none" style={{
        right: '-100%', 
        top: '50%',
        height: '100px',
        width: '100px',
        transform: 'translateY(-50%)',
      }}>
        <div className="absolute top-1/2 -left-1/4 h-0.5 w-1/2 border-t border-dashed border-blue-400"></div>
        <div className="absolute top-1/2 right-1/4 h-1/2 w-0.5 border-r border-dashed border-blue-400"></div>
        <ArrowRight className="absolute bottom-[-10px] right-[40px] w-5 h-5 text-blue-500 bg-white p-0.5 rounded-full rotate-45" />
      </div>
    );
  };


  return (
    <>
      <SectionWrapper className="pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center ">
          <div className="space-y-8 animate-fadeIn ">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium">
              <Zap className="w-4 h-4 mr-2 animate-pulse" />
              Next-Gen Facility Management
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Manage Facility Access & Billing With{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                QR Wristbands
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Universal access system for hotels, events, gaming centers, and
              entertainment spaces. One wristband, unlimited possibilities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button icon={ArrowRight} onClick={() => navigate("/register")}>
                Get Started Free
              </Button>
              <Button variant="outline" onClick={() => navigate("/pricing")}>
                View Pricing
              </Button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div
                className="animate-slideUp"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Active Facilities</div>
              </div>
              <div className="h-12 w-px bg-gray-200"></div>
              <div
                className="animate-slideUp"
                style={{ animationDelay: "0.4s" }}
              >
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Daily Scans</div>
              </div>
              <div className="h-12 w-px bg-gray-200"></div>
              <div
                className="animate-slideUp"
                style={{ animationDelay: "0.6s" }}
              >
                <div className="text-3xl font-bold text-gray-900">99.9%</div>
                <div className="text-sm text-gray-600">Uptime</div>
              </div>
            </div>
          </div>

          <div className="animate-fadeIn h-full w-full">
            
                <IphoneModel />
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper gradient>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, seamless, and secure facility management in four easy steps
          </p>
        </div>

        <div className="grid grid-cols-4 gap-8 md:gap-4 relative w-full mx-auto max-w-7xl">
          {howItWorksSteps.map((step, index) => (
            <div
              key={index}
              className={`group relative ${step.startCol} col-span-2 md:col-span-1 animate-slideUp`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 relative z-10 min-h-[160px] h-full
                            transform transition-all duration-300 
                            group-hover:shadow-2xl group-hover:scale-[1.03] group-hover:border-blue-300">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md transition-transform duration-300 group-hover:scale-110">
                    {step.number}
                  </div>
                  <div className="w-10 h-10 flex-shrink-0 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                    <step.icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
              
              <Connector isLast={index === howItWorksSteps.length - 1} />
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage facilities, track billing, and delight
            guests
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="animate-fadeIn hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card {...feature} />
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper gradient>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Perfect For Every Venue
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by leading facilities across multiple industries
          </p>
        </div>
        <div className="">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all group animate-slideUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                  <useCase.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 text-sm">{useCase.description}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center pt-20">
            <img
              src="2.png"
              alt="A centered and enlarged image"
              className="h-auto w-[500px] rounded-lg"
            />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}