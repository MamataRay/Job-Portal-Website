import { useState,useEffect,useMemo } from 'react';
import{
  Users,
  Calendar,
  MapPin,
  Briefcase,
  Download,
  Eye,
  ArrowLeft
} from "lucide-react";
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { useLocation , useNavigate } from 'react-router-dom';
import moment from 'moment';
import {getInitials} from  '../../utils/helper';
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatusBadge from '../../components/StatusBadge';
import ApplicantProfilePreview from '../../components/Cards/ApplicantProfilePreview';


const ApplicationViewer = () => {
  const location = useLocation();
  const jobId= location.state?.jobId || null;
  const navigate =useNavigate();
  const [applications , setApplications] =useState([]);
  const [loading,setLoading] =useState(true);
  const [selectedApplicant , setSelectedApplicant] =useState(null);

  const fetchApplications = async () => {
    try{
      setLoading(true);
      const response = await axiosInstance.get(
        API_PATHS.APPLICATIONS.GET_ALL_APPLICATIONS(jobId)
      );
      setApplications(response.data);
    }catch {
      console.log("Failed to fetch applications");
    }finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    if(jobId) fetchApplications();
    else navigate("/manage-jobs");
  }, []);

  // The endpoint already returns applications for a single job, so no grouping is needed
  const applicantList = useMemo(() => {
    if (!Array.isArray(applications)) return [];
    return applications.filter((app) => app && app.applicant);
  }, [applications]);

  // Group applications by job
  const groupedApplication = useMemo(() => {
    return applicantList.reduce((acc, app) => {
      const key = app.job?._id;
      if (!key) return acc;
      if (!acc[key]) {
        acc[key] = {
          job: app.job,
          applications: [],
        };
      }
      acc[key].applications.push(app);
      return acc;
    }, {});
  }, [applicantList]);

  const handleDownloadResume = (resumeUrl) => {
    if (!resumeUrl) return;
    window.open(resumeUrl, "_blank");
  };

  return (
    <DashboardLayout activeMenu='manage-jobs'>
      {loading && (
        <div className='flex flex-col items-center justify-center py-20'>
          <div className='animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600'></div>
          <p className='mt-4 text-sm text-gray-600'>Loading applications...</p>
        </div>
      )}

      <div className='bg-gray-50'>
        {/* Header */}
        <div className='mb-8'>
          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between'>
            <div className='flex items-center gap-4 mb-4 sm:mb-0'>
              <button 
                onClick={() => navigate("/manage-jobs")}
                className='group flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-white bg-white/50 hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 border-gray-200 hover:border-transparent rounded-xl transition-all duration-300 shadow-lg shadow-gray-100 hover:shadow-xl'
              >
                <ArrowLeft className='h-4 w-4 transition-transform group-hover:-translate-x-1'/>
                <span> Back</span>
              </button>
              <h1 className='text-xl md:text-2xl font-semibold text-gray-900'>
                Applications Overview
              </h1>
            </div>
          </div>
        </div>

        {/* MAin Content */}
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 pb-8'>
          {Object.keys(groupedApplication).length === 0 ? (
            // Empty state
            <div className='text-center py-16'>
              <Users className='mx-auto h-24 w-24 text-gray-300'/>
              <h3 className='mt-4 text-lg font-medium text-gray-900'>
                No applications available
              </h3>
              <p className='mt-2 text-gray-500'>
                No applications found at the moment.
              </p>
            </div>
          ): (
            // Applications by job
            <div className='space-y-8'>
              {Object.values(groupedApplication).map(
                ({ job, applications }) => (
                  <div
                    key={job._id}
                    className='bg-white rounded-xl shadow-xl shadow-md overflow-hidden'
                  >
                    {/* JOb header */}
                    <div className='bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4'>
                      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
                        <div>
                          <h2 className='text-lg font-semibold text-white'>
                            {job.title}
                          </h2>
                          <div className='flex flex-wrap items-center gap-4 mt-2 text-blue-100'>
                            <div className='flex items-center gap-1'>
                              <MapPin className='h-4 w-4'/>
                              <span className='text-sm'>{job.location}</span>
                            </div>
                            <div className='flex items-center gap-1'>
                              <Briefcase className='h-4 w-4'/>
                              <span className='text-sm'>{job.type}</span>
                            </div>
                            <div className='flex items-center gap-1'>
                              <span className='text-sm'>{job.category}</span>
                            </div>
                          </div>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2'>
                          <span className='text-sm text-white font-medium'>
                            {applications.length} Application
                            {applications.length !== 1 ? "s" : ""}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Application List */}
                    <div className='p-6'>
                      <div className='space-y-4'>
                        {applications.map((application) => (
                          <div className='flex flex-col md:flex-row md:items-center justify-between p-4 border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors'
                            key={application._id}
                          >
                            <div className='flex items-center gap-4'>
                              {/* Avatar */}
                              <div className='flex-shrink-0'>
                                {application.applicant.avatar ? (
                                  <img 
                                  src={application.applicant.avatar}
                                  alt={application.applicant.avatar}
                                  className='h-12 w-12 rounded-full object-cover' 
                                  />
                                ) : (
                                  <div className='h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center'>
                                    <span className='text-blue-600 font-semibold'>
                                      {getInitials(application.applicant.name)}
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* applicant info */}
                              <div className='min-w-0 flex-1'>
                                <h3 className='font-semibold text-gray-900'>
                                  {application.applicant.name}
                                </h3>
                                <p className='text-gray-600 text-sm'>
                                  {application.applicant.email}
                                </p>
                                <div className='flex items-center gap-1 mt-1 text-gray-500 text-xs'>
                                  <Calendar className="h-3 w-3"/>
                                  <span>
                                    Applied{" "}
                                    {moment(application.createdAt) ?.format(
                                      "Do MM YYYY"
                                    )}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className='flex items-center gap-3 mt-4 md:m-0'>
                              <StatusBadge status ={application.status}/>
                              <button
                                className='inline-flex items-center gap-2 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:to-blue-700 transition-colors'
                                onClick={() => 
                                  handleDownloadResume(
                                    application.applicant.resume
                                  )
                                }
                              >
                                <Download className='h-4 w-4'/>
                                Resume
                              </button>

                              <button 
                                className='inline-flex items-center gap-2 px-3 py-2 bg-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:to-gray-200 transition-colors'
                                onClick={() => 
                                  setSelectedApplicant(application)
                                }
                              >
                                <Eye className='h-4 w-4'/>
                                View Profile
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        {/* Profile Model */}
        {selectedApplicant && (
          <ApplicantProfilePreview
            selectedApplicant = {selectedApplicant}
            setSelectedApplicant={setSelectedApplicant}
            handleDownloadResume={handleDownloadResume}
            handleClose={() => {
              setSelectedApplicant(null);
              fetchApplications();
            }}
          />
        )}
      </div>
    </DashboardLayout>
  )
}

export default ApplicationViewer
