import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.models.js';

//==============================SIGNUP=====================
export const Signup = async (req, res) => {
    try{
        const { name, email, password, role } = req.body;
        
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            role
        });


        await user.save();

        res.status(201).json({
            success: true,
            message: 'User created successfully'
        });
    }catch(error){
        if (error.code === 11000) {
            res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

//======================LOGIN==============================

export const Login = async (req, res) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email})
        if(!user) return res.status(404).json({
            success: false,
            message: 'User not found'
        });

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(401).json({
            success: false,
            message: 'Invalid credentials'
        });
        
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.status(200).json({
            success : true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    }catch(error){
        res.status(401).json({
            success: false,
            message: error.message
        });
    }
}
