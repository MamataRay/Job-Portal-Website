const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");

//@desc Apply to a job
exports.applyToJob = async(req,res) => {
    try{
        if(req.user.role !== "jobseeker") {
            return res.status(403).json({ message :"Only job seekers can aply"});
        }

        if (!mongoose.isValidObjectId(req.params.jobId)) {
            return res.status(400).json({ message: "Invalid job id", id: req.params.jobId });
        }

        const existing = await Application.findOne({
            job: req.params.jobId,
            applicant : req.user._id,
        });

        if(existing){
            return res.status(400).json({message: "Already applied to this job"});
        }

        const application = await Application.create({
            job: req.params.jobId,
            applicant : req.user._id,
            resume: req.user.resume,
        });
        res.status(201).json(application);
    }catch(err){
        res.status(500).json({message: err.message});
    }
};

// Get logged-in user's applications
exports.getMyApplications = async (req, res) => {
    try{
        const apps = await Application.find({applicant: req.user._id})
        .populate("job", "title company location type")
        .sort({createdAt: -1});

        res.json(apps);
    }catch(err){
        res.status(500).json({message: err.message});
    }
};

//Get all applicants for job(Employer)
exports.getApplicantsForJob = async(req, res) => {
    try{
        if (!mongoose.isValidObjectId(req.params.jobId)) {
            return res.status(400).json({ message: "Invalid job id", id: req.params.jobId });
        }

        const job = await Job.findById(req.params.jobId);

        if(!job || job.company.toString()!== req.user._id.toString()){
            return res.status(403).json({message: "Not authorized to view applicants"});
        }

        const applications = await Application.find({job: req.params.jobId})
         .populate("job", "title location category type")
           .populate("applicant" ,"name email avatar resume");

        res.json(applications);
    }catch(err){
        res.status(500).json({message: err.message});
    }
};

//Get application By Id (Jobseeker or Employer)
exports.getApplicationById = async (req,res) => {
    try{
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid application id" , id: req.params.id});
        }

        const app = await  Application.findById(req.params.id)
         .populate("job" , "title")
         .populate("applicant"," name email avatar resume");

         if(!app) return res.status(404).json({message: "Application not found" , id: req.params.id});

         const isOwner = 
            app.applicant._id.toString() == req.user._id.toString() ||
            app.job.company.toString() == req.user._id.toString();

            if(!isOwner){
                return res.status(403).json({ message: "Not authorized to view this application"});
            }

        res.json(app);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}

//Update application status (Employer)
exports.updateStatus = async(req,res )=> {
    try{
        const {status} = req.body;
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid application id", id: req.params.id });
        }

        const app = await Application.findById(req.params.id).populate("job");

        if(!app || app.job.company.toString() !== req.user._id.toString()){
            return res.status(403).json({message: "Not authorized to update this application"});
        }

        app.status= status;
        await app.save();

        res.json({ message : "Application status updated" , status});
    }catch(err){
        res.status(500).json({message: err.message});
    }
}