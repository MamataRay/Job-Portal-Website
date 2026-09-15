import {
    MapPin,
    ArrowLeft,
    Building2,
    Clock,
    DollarSign,
    Users,
} from "lucide-react";
import { useState } from "react";
import { CATEGORIES, JOB_TYPES } from "../../utils/data";
import { useAuth } from "../../context/AuthContext";

const currencies = [
    { value: "USD", label: "$" },
    { value: "EUR", label: "€" },
    { value: "GBP", label: "£" },
    { value: "INR", label: "₹" },
    { value: "PKR", label: "Rs " },
];

const JobPostingPreview = ({formData,setIsPreview}) => {
    const {user } =useAuth();
    const [logoError, setLogoError] = useState(false);

    const showLogo = user?.companyLogo?.trim() && !logoError;

    const formatSalary = (value) =>
        value ? `$${Number(value).toLocaleString()}` : null;

    const salaryRange = [formatSalary(formData.salaryMin), formatSalary(formData.salaryMax)]
        .filter(Boolean)
        .join(" - ");

    return <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
            {/* Header with glassmorphism effect */}
            <div className="mb-10 backdrop-blur-sm bg-white/80 border border-white/20 px-6 pt-6 pb-4 shadow-xl rounded-2xl">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <h2 className="text-lg md:text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                            Job Preview
                        </h2>
                    </div>
                    <button
                        onClick={() => setIsPreview (false)}
                        className="group flex items-center space-x-2 px-6 py-3 text-xs md:text-sm font-medium text-gray-600 hover:text-white bg-white/50 hover:bg-gradient-to-br hover:from-blue-500 hover:to-blue-600 border border-gray-200 hover:border-transparent rounded-xl transition-all duration-300 shadow-lg shadow-gray-100 hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1"/>
                        <span>Back to Edit</span>
                    </button>
                </div>
                {/* Main content card */}
                <div className="">
                    {/* Hero section eith clean background */}
                    <div className="relative bg-white px-0 pt-10 pb-8 border-b border-gray-100">
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-0">
                                <div className="flex-1">
                                    <h1 className="text-lg lg:text-xl font-semibold mb-2 leading-tight text-gray-900">
                                        {formData.jobTitle}
                                    </h1>
                                    <div className="flex items-center space-x-4 text-gray-600">
                                        <div className="flex items-center space-x-2">
                                            <MapPin className="h-4 w-4"/>
                                            <span className="text-sm font-medium">
                                                {formData.isRemote ? "Remote" : formData.location}
                                            </span>
                                            {formData.isRemote && formData.location && (
                                                <span className="text-sm text-gray-500">
                                                    {" "}
                                                    • {formData.location}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    {salaryRange && (
                                        <div className="flex items-center space-x-1 px-4 py-2 mt-3 bg-green-50 text-sm text-green-700 font-semibold rounded-full border border-green-200 w-fit">
                                            <DollarSign className="h-4 w-4"/>
                                            <span>{salaryRange}</span>
                                        </div>
                                    )}
                                </div>
                                {showLogo ? (
                                    <img 
                                    src={user.companyLogo} 
                                    alt="Company logo"
                                    onError={() => setLogoError(true)}
                                    className="h-16 md:h-20 w-16 md:w-20 object-cover rounded-2xl border-4 border-white/20 shadow-lg"
                                    />
                                ) : (
                                    <div className="h-20 w-20 bg-gray-50 border-2 border-gray-200 rounded-2xl flex items-center justify-center">
                                        <Building2 className="h-8 w-8 text-gray-400"/>
                                    </div>
                                )}
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-3 mt-6">
                                <span className="px-4 py-2 bg-blue-50 text-sm text-blue-700 font-semibold rounded-full border border-blue-200">
                                    {
                                        CATEGORIES.find((c) => c.value === formData.category)
                                        ?.label
                                    }
                                </span>
                                <span className="px-4 py-2 text-sm bg-purple-50 text-purple-700 font-semibold rounded-full border border-purple-200" >
                                    {JOB_TYPES.find((j) => j.value === formData.jobType)?.label}
                                </span>
                                <div className="flex items-center space-x-1 px-4 py-2 bg-gray-50 text-sm text-gray-700 font-semibold rounded-full border border-gray-200">
                                    <Clock className="h-4 w-4"/>
                                    <span>Posted today</span>
                                </div>
                            </div>

                            
                        </div>
                    </div>

                    {/*  Content Section*/}
                    <div className="px-0 pb-8 space-y-8">
                        {/* Salary senction */}
                        {/* <div className="">
                            <div className="">
                                <div className="">
                                    <div className="">
                                        <div className="">
                                            <div className="">
                                                <DollarSign className=""/>
                                            </div>
                                            <div>
                                                <h3 className="">
                                                    Compensation
                                                </h3>
                                                <div className="flex items-center gap-1">
                                                {
                                                    currencies.find(
                                                    (c) =>  c.value === formData.currency
                                                )?.label
                                                }
                                                {formData.salaryMin ? formData.salaryMin.toLocaleString() : ""}- {" "}
                                                {
                                                    formData.currency && currencies.find(
                                                        (c) => c.value === formData.currency
                                                    )?.label
                                                }
                                                {formData.salaryMax ? formData.salaryMax.toLocaleString() : ""}
                                                <span className="">
                                                    Per year
                                                </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="">
                                            <Users className=""/>
                                            <span>Competitive</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    </div>
}
export default JobPostingPreview
