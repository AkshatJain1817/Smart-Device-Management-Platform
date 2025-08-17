import { required } from 'joi';
import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    type:{
        type: String,
        required: true,
    },
    status:{
        type: String,
        enum: ['active', 'inactive', 'maintenance'],
        default: 'inactive'
    },
    last_active_at:{
        type: Date,
        default: null
    },
    owner_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    }
},{ timestamps: true });

deviceSchema.index({ owner_id: 1, name: 1 });

const Device = mongoose.model('Device', deviceSchema);
export default Device;
