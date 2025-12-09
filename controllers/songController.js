const Song = require('../models/Song'); // Đảm bảo đường dẫn này là đúng
const mongoose = require('mongoose'); // Cần Mongoose để kiểm tra tính hợp lệ của ObjectId

// @route   GET api/songs
// @desc    Lấy tất cả các bài hát
// @access  Public
exports.getAllSongs = async (req, res) => {
    try {
        // Sử dụng .lean() để truy vấn nhanh hơn
        const songs = await Song.find().populate('user_id', 'username').lean();
        res.json(songs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Lỗi Server nội bộ.');
    }
};

// @route   GET api/songs/:id
// @desc    Lấy chi tiết một bài hát theo ID
// @access  Public
exports.getSongById = async (req, res) => {
    try {
        const id = req.params.id;

        // 🛑 BƯỚC 1: KIỂM TRA TÍNH HỢP LỆ CỦA ID (RẤT QUAN TRỌNG)
        // Nếu ID không phải là định dạng ObjectId hợp lệ của MongoDB, Mongoose sẽ báo lỗi 500 hoặc truy vấn thất bại.
        if (!mongoose.Types.ObjectId.isValid(id)) {
            // Trả về 404 (Not Found) nếu ID không hợp lệ về mặt định dạng
            return res.status(404).json({ message: 'Bài hát không tồn tại (ID không hợp lệ).' });
        }

        // 🛑 BƯỚC 2: TÌM BÀI HÁT
        // Sử dụng .lean() để nhận đối tượng JS thuần túy, nhanh hơn
        const song = await Song.findById(id).populate('user_id', 'username').lean();

        if (!song) {
            // Nếu định dạng ID hợp lệ nhưng không tìm thấy trong DB
            return res.status(404).json({ message: 'Bài hát không tồn tại.' });
        }

        res.status(200).json(song);
    } catch (error) {
        // Xử lý lỗi server chung hoặc lỗi truy vấn database
        console.error(error);
        res.status(500).json({ message: 'Lỗi Server nội bộ khi lấy chi tiết bài hát.' });
    }
};

// @route   POST api/songs
// @desc    Tạo một bài hát mới
// @access  Private (Cần authenticateToken)
exports.createSong = async (req, res) => {
    // Lưu ý: user_id được gắn vào req.user sau khi xác thực token
    const { title, artist, lyrics_chords } = req.body;
    
    try {
        const newSong = new Song({
            title,
            artist,
            lyrics_chords,
            user_id: req.user.id // Lấy ID người dùng từ Token đã xác thực
        });

        const song = await newSong.save();
        res.json(song);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Lỗi Server nội bộ khi tạo bài hát.');
    }
};