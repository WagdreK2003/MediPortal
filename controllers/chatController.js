// Get chat history between two users (basic stub)
export const history = async (req, res, next) => {
  try {
    // Replace with actual chat history logic
    res.json({ message: 'Chat history endpoint not yet implemented.' });
  } catch (err) {
    next(err);
  }
};
import Appointment from '../models/appointment.js';
import User from '../models/user.js';

// Patient requests appointment
export const createAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, time } = req.body;
    const doctor = await User.findById(doctorId);

    if (!doctor || doctor.role !== 'doctor') {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date,
      time,
      status: 'pending'
    });

    res.status(201).json(appointment);
  } catch (err) {
    next(err);
  }
};

// Patient views their appointments
export const listForPatient = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate('doctor', 'name email');
    res.json(appointments);
  } catch (err) {
    next(err);
  }
};

// Doctor views requests
export const listForDoctor = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ doctor: req.user._id })
      .populate('patient', 'name email');
    res.json(appointments);
  } catch (err) {
    next(err);
  }
};

// Doctor accepts/rejects appointment
export const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    if (String(appointment.doctor) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    appointment.status = status;
    await appointment.save();

    res.json(appointment);
  } catch (err) {
    next(err);
  }
};