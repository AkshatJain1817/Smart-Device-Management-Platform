import express from "express"
import { createLog, getLogs, getUsage} from "../controllers/log.controllers.js"
import authmiddleware from "../middleware/auth.middleware.js"
import { validate } from "../middleware/validate.middleware.js"
import { logSchema } from "../validators/log.validators.js"

const router = express.Router();

router.post("/:id/logs", authmiddleware, validate(logSchema), createLog)
router.get("/:id/logs", authmiddleware, getLogs)
router.get("/:id/usage", authmiddleware, getUsage)

export default router;