import {Bookmark , Building,Building2 , Calendar , MapPin} from "lucide-react";
import moment from "moment";
import { useAuth } from "../../context/AuthContext";
import StatusBadge from "../StatusBadge";

const JobCard = ({ job, onClick , onToggleSave, onApply, saved, hideApply}) => {
    const  {user} = useAuth();
    const formatSalary = (min,max) => {
        const formatNumber =(num) => {
            if (num == null || num === "") return "N/A";
            if(num>=1000) return `$${(num/1000).toFixed(0)}k`;
            return `$${num}`;
        };
        return `${formatNumber(min)} - ${formatNumber(max)}`;
    };
  return  <div
        className="bg-white rounded-xl border border-gray-100 p-4 cursor-pointer"
        onClick={onClick}
    >
     <div className="flex items-start justify-between gap-4">
        <div className="flex items-center space-x-4">
            {job?.company?.companyLogo ? (
                <img 
                    src={job?.company?.companyLogo} 
                    alt="Company Logo" 
                    className="h-10 w-10 rounded-lg object-cover"
                    />
            ): (
                <div className="h-10 w-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-blue-600"/>
                </div>
            )}

            <div>
                <h3 className="font-medium text-gray-900">
                    {job?.title}
                </h3>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Building className="w-4 h-4"/>
                    {job?.company?.companyName}
                </p>
            </div>
        </div>
        {user && (
            <button
                className=""
                onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave?.();
                }}>
                <Bookmark 
                    className={`w-5 h-5 hover:text-blue-600 ${
                        job?.isSaved || saved ? "text-blue-600" : "text-gray-400"
                    }`}
                    />
                </button>
        )}
    </div> 

    <div className="mt-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4"/>
                {job?.location}
            </span>
            <span
                className={`px-3 py-1 rounded-full font-medium ${
                    job?.type === "Full-Time"
                    ? "bg-green-100 text-green-800"
                    : job?.type === "Part-Time"
                    ?"bg-yellow-100 text-yellow-800"
                    :job?.type === "Contract"
                    ? "bg-purple-100 text-purple-800"
                    :"bg-blue-100 text-blue-800"
                }`}>
                    {job?.type}
                </span>
                {job?.category && <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                    {job?.category}
                </span>}
        </div>
    </div>

    <div className="mt-3">
        <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4"/>
                {job?.createdAt
                ? moment(job.createdAt).format("Do MMM YYYY")
                : "N/A"}
            </span>
        </div>
    </div>

    <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-sm font-medium text-gray-900">
            {formatSalary(job?.salaryMin, job?.salaryMax)}
        </div>
        {!saved && (
            <>
            {job?.applicationStatus ? (
                <StatusBadge status ={job?.applicationStatus}/>
            ):(
                !hideApply && (
                    <button
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                        onClick={(e)=> {
                            e.stopPropagation();
                            onApply?.();
                        }}>
                            Apply now
                        </button>
                )
            )}
            </>
        )}
        
    </div>
    </div>
  
}

export default JobCard
