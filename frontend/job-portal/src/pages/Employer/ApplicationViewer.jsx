import { useState,useEffect,useMemo } from 'react';
import{
  Users,
  Calender,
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


const ApplicationViewer = () => {
  return (
    <DashboardLayout activeMenu='manage-jobs'>ApplicationViwer</DashboardLayout>
  )
}

export default ApplicationViewer
