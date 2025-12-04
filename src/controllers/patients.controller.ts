import { PatientService } from "../services/patient.service";
import { ErrorMessage } from "../constants/error.constant";
import { Router, Request, Response } from "express";
import { ErrorLogService } from "../services/errorlogs.service";

const router = Router();

router.get('/all', async (request: Request, response: Response) => {
  try {
    const snapshot = await PatientService.getAllPatients();

    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    const totalCount = data.length;

    return response.status(200).json({ totalCount, data });
  } catch (error) {
    console.error(error);
    return response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

router.delete("/delete", async (request: Request, response: Response) => {
  try {
    const { id } = request.body
    await PatientService.deletePatient(id);
    return response.status(200).json({ success: true });
  } catch (error: any) {
    ErrorLogService.LogError(error);
    return response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

export default router;