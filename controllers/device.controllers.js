import { json } from "express";
import Device from "../models/device.models.js";

//===============register devices======================
export const createDevice = async (req, res) =>{
    try{
        const {name, type, status} = req.body;
        const device = new Device({
            name,
            type,
            status,
            owner_id: req.user.id,
        })

        await device.save();

        return res.status(201).json({
            success: true,
            device
        });
    }catch(err){
        console.error("Error creating device:", err);
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

//===================get all devices===========================
export const getDevices = async (req, res) => {
    try{
        const { type, status } = req.query;

        const filters = { owner_id: req.user.id}
        if(type){
            filters.type = type;
        }
        if(status){
            filters.status = status;
        }

        const devices = await Device.find(filters)
            .populate('owner_id', 'name email')
        
        res.status(200).json({
            success: true,
            devices
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

//=================get single device=========================
export const getOneDevice = async (req, res) => {
    try{
        const device = await Device.findById({
            _id: req.params.id,
            owner_id: req.user.id
        }).populate('owner_id', 'name email');
            
        if(!device){
            return res.status(404).json({
                success: false,
                message: "Device not found"
            });
        }

        return res.status(200).json({
            success: true,
            device
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


//=================update device===================================

export const updateDevice = async (req, res) => {
    try{
        const {id}  = req.params;

        const device = await Device.findOne({_id: id, owner_id: req.user.id});
        if(!device){
            return res.status(404).json({
                success: false,
                message: "Device not found"
            });
        }

        Object.assign(device, req.body)
        await device.save();

        res.json({
            success: true,
            device
        });
    }catch(error){
        console.error("Error updating device:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

//=================delete device===================================
export const deleteDevice = async (req, res) => {
    try{
        const { id } = req.params;

        const device = await Device.findOneAndDelete({ _id: id, owner_id: req.user.id });
        if(!device){
            return res.status(404).json({
                success: false,
                message: "Device not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Device deleted successfully"
        })
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//=================heartbeat===================================
export const heartBeat = async (req, res) => {
    try{
        const {id} = req.params;
        const {status} = req.body;

        const device = await Device.findOne({ _id: id, owner_id: req.user.id})
        if(!device){
            return res.status(404).json({
                success: false,
                message: "Device not found"
            });
        }

        device.status = status;
        device.last_active_at = new Date();
        await device.save();

        res.json({
            success: true,
            message: "Devvice HeartBeat recorded",
            last_active_at: device.last_active_at
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}