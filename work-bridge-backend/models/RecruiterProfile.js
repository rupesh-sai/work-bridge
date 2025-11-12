import mongoose from 'mongoose';

const recruiterProfileSchema = new mongoose.Schema({
    user : { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company : {
        type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true
    }
},{timestamps : true})

const RecruiterProfile = mongoose.model('RecruiterProfile', recruiterProfileSchema);

export default RecruiterProfile;