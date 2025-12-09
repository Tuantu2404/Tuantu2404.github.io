const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxlength: 255
    },
    artist: {
        type: String,
        maxlength: 100
    },
    lyrics_chords: {
        type: String,
        required: true
    },
    user_id: { // Khóa ngoại (reference) tới User
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Tham chiếu đến Model User
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Song', SongSchema);