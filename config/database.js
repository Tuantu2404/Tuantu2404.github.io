const mongoose = require('mongoose');

async function connectDB() {
    try {
        // Mongoose sử dụng MONGO_URI để kết nối
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Kết nối MongoDB thành công.');
    } catch (error) {
        console.error('❌ Lỗi kết nối MongoDB:', error);
        // Thoát ứng dụng nếu kết nối DB thất bại
        process.exit(1); 
    }
}

module.exports = connectDB; // Export hàm kết nối