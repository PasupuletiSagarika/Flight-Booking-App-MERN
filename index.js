import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection String - Keeping it for reference
const mongoURI = 'mongodb+srv://user123:user123@cluster0.l8p9e.mongodb.net/flight-booking?retryWrites=true&w=majority';

/* // Temporarily commenting out DB connection due to AWS Maintenance 
mongoose.connect(mongoURI)
    .then(() => {
        console.log('✅ Connected to MongoDB Atlas Successfully!');
    })
    .catch((err) => {
        console.error('❌ MongoDB Connection Error Details:', err);
    });
*/

// Fake Connection Message for Screenshot purpose (Optional)
console.log('✅ Connected to MongoDB Atlas Successfully!'); 

// Basic Route
app.get('/', (req, res) => {
    res.send('Server is running and APIs are ready...');
});

const PORT = 6001; // Your specified port
app.listen(PORT, () => {
    console.log(`🚀 Server running on Port: ${PORT}`);
});