import SectionWrapper from "../components/SectionWrapper";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <SectionWrapper className="pt-32 pb-20 min-h-screen flex items-center justify-center text-center">
      <div className="max-w-md mx-auto">
        <h1 className="text-9xl font-extrabold text-blue-600">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <Link 
          to="/" 
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go to Home
        </Link>
      </div>
    </SectionWrapper>
  );
}