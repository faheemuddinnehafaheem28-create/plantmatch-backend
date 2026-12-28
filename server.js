import express, { application } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import plantRoutes from './route/plantRoutes.js';
import connectDB from './config/database.js';
import contactRoutes from "./route/contactRoutes.js";
import authRoutes from './route/authRoutes.js';
import donateRoutes from './route/donateRoutes.js';
import testimonialRoutes from './route/testimonialRoutes.js';
import orderRoutes from "./route/orderRoutes.js";
import wishlistRoutes from "./route/wishlistRoutes.js";
import cartRoutes from "./route/cartRoutes.js";
import reviewRoutes from "./route/reviewRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/plants', plantRoutes);
app.use('/api/contact', contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/donate", donateRoutes);
app.use("/api/testimonial", testimonialRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/reviews", reviewRoutes);


app.get('/',(req , res)=>{
    res.send("API is running");
});

const PORT = process.env.PORT || 7000;
connectDB();

app.listen(PORT,() =>{
    console.log(`Server is running on port ${PORT}`);
});
export default app;

