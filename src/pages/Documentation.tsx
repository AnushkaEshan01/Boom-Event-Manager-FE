import { BookOpen, Zap, Search, LayoutList, Code, Shield, Users } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';

export default function Documentation() {
    const categories = [
        { 
            icon: Zap, 
            title: 'Getting Started', 
            description: 'Quick start guides for new facilities. Setup, activation, and initial configuration.', 
            slug: 'getting-started' 
        },
        { 
            icon: Shield, 
            title: 'Access & Security', 
            description: 'Managing staff roles, facility access points, and security protocols.', 
            slug: 'security' 
        },
        { 
            icon: Users, 
            title: 'Guest Management', 
            description: 'Handling check-ins, wristband issuance, and guest profile management.', 
            slug: 'guest-management' 
        },
        { 
            icon: Code, 
            title: 'API Integration', 
            description: 'Technical reference for our RESTful API, webhooks, and custom development.', 
            slug: 'api' 
        },
        { 
            icon: LayoutList, 
            title: 'Billing & Payments', 
            description: 'Setting up pricing rules, managing transactions, and consolidated checkout.', 
            slug: 'billing' 
        },
        { 
            icon: Search, 
            title: 'Troubleshooting', 
            description: 'Common issues, error codes, and solutions for system maintenance.', 
            slug: 'troubleshoot' 
        },
    ];

    return (
        <SectionWrapper className="pt-32 pb-20 min-h-screen">
            <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium mb-6">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Official Documentation
                </div>
                <h1 className="text-5xl font-bold text-gray-900 mb-4 animate-fadeInDown">
                    BandAccess Knowledge Base
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                    Find guides, tutorials, and comprehensive technical references to maximize the power of BandAccess.
                </p>
                
                <div className="max-w-xl mx-auto mt-8 relative animate-slideUp" style={{ animationDelay: '0.4s' }}>
                    <input 
                        type="search" 
                        placeholder="Search documentation (e.g., 'offline scanning')"
                        className="w-full px-6 py-4 border border-gray-300 rounded-xl shadow-lg focus:ring-2 focus:ring-blue-500 transition-all outline-none text-lg"
                    />
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((category, index) => (
                    <div 
                        key={index} 
                        className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer animate-fadeIn" 
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className={`w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                            <category.icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {category.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-sm">{category.description}</p>
                    </div>
                ))}
            </div>
            
            <div className="text-center mt-16 animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
                <p className="text-gray-600 mb-4">Can't find what you need?</p>
                <button className="text-lg text-blue-600 font-medium hover:underline">
                    Contact our Support Team &rarr;
                </button>
            </div>
        </SectionWrapper>
    );
}