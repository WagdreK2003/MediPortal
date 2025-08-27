import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true, lowercase: true, index: true },
password: { type: String, required: true },
role: { type: String, enum: ['patient', 'doctor', 'admin'], default: 'patient' },
specialization: { type: String },
availableSlots: [{ type: Date }],
blocked: { type: Boolean, default: false }
}, { timestamps: true });


export default mongoose.model('User', userSchema);