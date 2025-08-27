import mongoose from 'mongoose';


const chatRoomSchema = new mongoose.Schema({
participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }], // usually 2 users
key: { type: String, unique: true, index: true } // sorted ${u1}__${u2}
}, { timestamps: true });


export default mongoose.model('ChatRoom', chatRoomSchema);