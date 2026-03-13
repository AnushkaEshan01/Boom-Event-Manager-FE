import {
  Scan,
  CreditCard,
  Bell,
  Smartphone,
  BarChart3,
  Wifi,
  Shield,
  Settings,
  Clock,
  DollarSign,
  Users,
  Zap,
} from "lucide-react";
import Card from "../components/Card";
import SectionWrapper from "../components/SectionWrapper";
import BandCanvas from "../components/BandCanvas"; 

export default function Services() {
  const coreServices = [
    {
      icon: Scan,
      title: "QR Wristband Management",
      description:
        "Generate, issue, and manage secure QR wristbands for guests. Track band status, assign to guests, and deactivate when needed. Support for physical and digital bands.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Shield,
      title: "Facility Access Scanning",
      description:
        "Real-time QR scanning at facility entry points. Validate guest access permissions, check facility capacity, and log all entry/exit events for security and analytics.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: CreditCard,
      title: "Real-time Billing & Charges",
      description:
        "Automatic charge calculation based on usage. Track time-based services, per-use fees, and consumption. All charges linked to guest wristband for consolidated billing.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Bell,
      title: "Instant Notifications",
      description:
        "Push notifications to guests for new charges, facility access confirmations, and balance updates. Email summaries and SMS alerts for important events.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Smartphone,
      title: "Guest Self-Check Balance",
      description:
        "Guests scan their wristband QR code to view current balance, charge history, and facility usage. No login required - instant access via scan.",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: BarChart3,
      title: "Advanced Reporting",
      description:
        "Comprehensive analytics on facility usage, revenue by service, peak hours, and guest behavior. Export reports in multiple formats for business intelligence.",
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      icon: DollarSign,
      title: "Dynamic Pricing Rules",
      description:
        "Set time-based pricing (peak/off-peak hours), seasonal rates, promotional discounts, and loyalty rewards. Support for membership tiers and group discounts.",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: Users,
      title: "Multi-Role Admin Tools",
      description:
        "Role-based access control for owners, managers, and staff. Different permission levels for operations, billing, reporting, and configuration.",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: Wifi,
      title: "Offline Scanning Support",
      description:
        "Continue operations even without internet. Offline mode syncs charges and access logs when connection is restored. Perfect for remote or temporary venues.",
      gradient: "from-violet-500 to-purple-500",
    },
    {
      icon: Settings,
      title: "Facility Configuration",
      description:
        "Customize facility types, operating hours, capacity limits, and access rules. Set up multiple facilities and manage them from a single dashboard.",
      gradient: "from-red-500 to-pink-500",
    },
    {
      icon: Clock,
      title: "Instant Checkout",
      description:
        "Consolidated billing at checkout with itemized breakdown. Accept multiple payment methods. Generate detailed receipts and invoices automatically.",
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      icon: Zap,
      title: "API & Integrations",
      description:
        "RESTful API for custom integrations. Connect with existing PMS, POS systems, payment gateways, and accounting software. Webhooks for real-time events.",
      gradient: "from-cyan-500 to-blue-500",
    },
  ];

  const howItWorksSteps = [
    {
      number: 1,
      color: "from-blue-600 to-cyan-500",
      title: "Guest Registration",
      description:
        "When guests check in, they're assigned a unique QR wristband linked to their profile. The system tracks their personal info, payment method, and access permissions.",
    },
    {
      number: 2,
      color: "from-purple-600 to-pink-500",
      title: "Facility Access Control",
      description:
        "Staff scan wristbands at entry points. The system validates access rights, checks capacity, and logs the entry. If charges apply, they're automatically added to the guest's bill.",
    },
    {
      number: 3,
      color: "from-green-600 to-emerald-500",
      title: "Automatic Billing",
      description:
        "Every scan, purchase, or service is tracked in real-time. Pricing rules apply dynamically based on time, duration, and guest tier. Guests receive instant notifications of new charges.",
    },
    {
      number: 4,
      color: "from-orange-600 to-red-500",
      title: "Consolidated Checkout",
      description:
        "At checkout, all charges are pre-calculated and itemized. Guests review and pay their total bill instantly. Receipts are generated automatically and sent via email.",
    },
  ];

  return (
    <>
      <SectionWrapper className="pt-32">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium mb-6">
            <Shield className="w-4 h-4 mr-2" />
            Comprehensive Solution
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 animate-fadeInDown">
            Everything You Need to Run{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Modern Facilities
            </span>
          </h1>
          <p
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fadeIn"
            style={{ animationDelay: "0.2s" }}
          >
            BandAccess provides a complete facility management ecosystem with QR
            wristband technology, real-time billing, and powerful admin tools to
            streamline operations and enhance guest experiences.
          </p>
        </div>
      </SectionWrapper>
      <div className="flex justify-center mb-16 relative">
        <BandCanvas />
      </div>
      <SectionWrapper gradient>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Core Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Built on industry best practices and designed for scalability
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreServices.map((service, index) => (
            <div
              key={index}
              className="animate-fadeIn hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Card {...service} />
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-fadeInLeft">
              How It Works Behind the Scenes
            </h2>

            <div className="relative  pl-14 space-y-12">
              {howItWorksSteps.map((step, index) => (
                <div
                  key={index}
                  className="relative animate-slideUp"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div
                    className={`absolute -left-[45px] top-0 w-10 h-10 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-xl border-4 border-white transition-transform duration-300`}
                  >
                    {step.number}
                  </div>
                  <div className="border-l-4 border-gray-200 pl-6 pt-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-slideUp">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-3xl blur-3xl opacity-20"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
              <div className="space-y-6">
                <div
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 animate-fadeInRight"
                  style={{ animationDelay: "0.1s" }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">
                          Active Guests
                        </div>
                        <div className="text-2xl font-bold text-gray-900">
                          247
                        </div>
                      </div>
                    </div>
                    <div className="text-green-600 text-sm font-medium">
                      +12% today
                    </div>
                  </div>
                </div>

                <div
                  className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 animate-fadeInRight"
                  style={{ animationDelay: "0.2s" }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">
                          Today's Revenue
                        </div>
                        <div className="text-2xl font-bold text-gray-900">
                          $8,425
                        </div>
                      </div>
                    </div>
                    <div className="text-green-600 text-sm font-medium">
                      +24% vs avg
                    </div>
                  </div>
                </div>

                <div
                  className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 animate-fadeInRight"
                  style={{ animationDelay: "0.3s" }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-500 rounded-lg flex items-center justify-center">
                        <Scan className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Total Scans</div>
                        <div className="text-2xl font-bold text-gray-900">
                          1,842
                        </div>
                      </div>
                    </div>
                    <div className="text-green-600 text-sm font-medium">
                      Real-time
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: "98%", label: "Uptime" },
                    { value: "0.3s", label: "Scan Time" },
                    { value: "4.9", label: "Rating" },
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-50 rounded-xl p-4 text-center hover:bg-white hover:shadow-lg transition-all duration-300"
                    >
                      <div className="text-2xl font-bold text-gray-900">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
