const SavedJob = require("../models/SavedJob");

//@desc Save a job (jobseeker only)
exports.saveJob = async (req, res) => {
    try {
        const exists = await SavedJob.findOne({job : req.params.jobId,jobSeeker: req.user._id});
        if(exists) return res.status(400).json ({message:"Job already saved"});

        const saved = await SavedJob.create({job: req.params.jobId,jobSeeker: req.user._id});
        res.status(201).json(saved); 
    } catch (err) {
        res.status(500).json({ message:"Failed to save job", error: err.message });
    }
};

//@desc Unsave a job (jobseeke   only)
exports.unsaveJob = async (req, res) => {
    try {
        await SavedJob.findOneAndDelete({job: req.params.jobId,jobseeker: req.user._id});
        res.json({message: "Job removed from saved list"});
    } catch (err) {
        res.status(500).json({ message:"Failed to remove saved job" ,error: err.message });
    }
};

//@desc Get all saved jobs for logged-in jobseeker
exports.getMySavedJobs = async (req, res) => {
    try {
        const savedJobs = await SavedJob.find({ jobSeeker: req.user._id })
            .populate({
                path: "job",
                populate: {
                    path:"company",
                    select:"name companyName companyLogo",
                }
            });

        res.json(savedJobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
