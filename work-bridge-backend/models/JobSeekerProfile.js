import mongoose from "mongoose";

const jobSeekerProfileSchema  = new mongoose.Schema({
    userId : { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    phoneNubmer: { type: String, required: true },
    education: {
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        yearOfGraduation: { type: Number, required: true }
    }
})

const JobSeekerProfile = mongoose.model("JobSeekerProfile", jobSeekerProfileSchema);

export default JobSeekerProfile;