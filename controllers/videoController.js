// For now we return Google STUN servers (free). 
// In production, add TURN servers like Twilio or Coturn.

export const iceServers = async (req, res, next) => {
  try {
    res.json({
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ]
    });
  } catch (err) {
    next(err);
  }
};