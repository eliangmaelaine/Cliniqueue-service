import { AppointmentService } from "../services/appointment.service";
import { PatientService } from "../services/patient.service";
import { ErrorMessage } from "../constants/error.constant";
import { Router, Request, Response } from "express";

const router = Router();

router.get("/summary", async (req: Request, res: Response) => {
  try {
    const [appointments, patients] = await Promise.all([
      AppointmentService.getAllAppointment(),
      PatientService.getAllPatients(),
    ]);

    const totalAppointmentCount = appointments?.size ?? 0;
    const totalPatientCount = patients?.size ?? 0;

    return res.status(200).json({
      totalAppointmentCount: totalAppointmentCount,
      totalPatientCount: totalPatientCount,
    });
  } catch (error) {
    return res.status(500).json({ message: ErrorMessage.DEFAULT });
  }
});

export default router;
