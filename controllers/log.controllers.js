import Log from "../models/log.models.js";
import Device from "../models/device.models.js";
import mongoose from "mongoose";

//======================create log==============================
export const createLog = async (req,res) => {
    try{
        const {id} = req.params
        const {event, value} = req.body;

        const device = await Device.findOne({
            _id: new mongoose.Types.ObjectId(id),
            owner_id: new mongoose.Types.ObjectId(req.user.id)
        });
        if(!device) {
            return res.status(404).json({message: "Device not found"});
        }

        const log = new Log({
            device_id: new mongoose.Types.ObjectId(id),
            event,
            value
        })
        await log.save();

        res.status(201).json({ success: true, log})
    }catch(err) {
        console.error(err);
        res.status(500).json({message: "Internal server error"});
    }
}

//==========================get last 10 logs===============================
export const getLogs = async (req, res) => {
    try{
        const { id } = req.params;
        const limit = parseInt(req.query.limit) || 10;

        const device = await Device.findOne({
            _id: new mongoose.Types.ObjectId(id),
            owner_id: new mongoose.Types.ObjectId(req.user.id)
        });
        if(!device){
            return res.status(404).json({message: "Device not found"});
        }

        const logs = await Log.find({ device_id: new mongoose.Types.ObjectId(id) })
            .sort({ timestamp: -1 })
            .limit(limit);
        
        res.status(200).json({ success: true, logs });
    }catch(err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }
}

//================================useage analytics================================
export const getUsage = async (req, res) => {
    try{
        const {id} = req.params;
        const range = req.query.range || "24h"

        const device = await Device.findOne({
            _id: new mongoose.Types.ObjectId(id),
            owner_id: new mongoose.Types.ObjectId(req.user.id)
        });
        if(!device){
            return res.status(404).json({success: "false", message: "device not found"})
        }

        let cutoff = new Date(Date.now()-24 * 60 * 60 * 1000)
        if(range.endsWith("h")){
            const hours = parseInt(range);
            cutoff = new Date(Date.now()-hours * 60 * 60 * 1000)
        }

        const usage = await Log.aggregate([
            { $match: { device_id: device._id, timestamp:{$gte:cutoff}}},
            { $group: {_id: null, total: {$sum: "$value"}}}
        ])

        res.json({
            success: true,
            device_id: device._id,
            total_units: usage.length> 0 ? usage[0].total : 0,
            range
        })
    }catch(error){
        res.status(500).json({ success: false, message: error.message})
    }
}