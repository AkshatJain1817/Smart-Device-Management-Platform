import { required } from 'joi';
import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
    device_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Device',
        required: true,
        index: true
    },
    event_type:{
        type: String,
        required: true,
    },
    value:{
        type: string,
        required: true,
    },
    timestamp:{
        type: Date,
        default: Date.now
    },
},{ timestamps: true });

logSchema.index({ device_id: 1, timestamp: -1 });

const Log = mongoose.model('Log', logSchema);
export default Log;