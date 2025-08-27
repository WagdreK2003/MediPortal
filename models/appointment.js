import mongoose from 'mongoose';


const appointmentSchema = new mongoose.Schema({
patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
date: { type: Date, required: true },
status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' }
}, { timestamps: true });


export default mongoose.model('Appointment', appointmentSchema);