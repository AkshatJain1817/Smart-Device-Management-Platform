import cron from 'node-cron';
import Device from '../models/device.models.js';


cron.schedule("0 * * * *", async () => {
    try{
        const cutoff = new Date(Date.now()-24 * 60 * 60 * 1000)

        const result = await Device.updateMany(
            { last_active_at: { $lt : cutoff }, status: 'active'},
            { $set: {status: 'inactive' } }
        )

        if(result.modifiedCount > 0){
            console.log(`auto-deactivated ${result.modifiedCount} devices`);
        }
    }catch(error){
        console.error("Error in cron job:", error);
    }
})