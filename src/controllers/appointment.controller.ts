import { Router, Request, Response } from "express";
import { AppointmentService } from "../services/appointment.service";
import { ErrorLogService } from "../services/errorlogs.service";
import { ErrorMessage } from "../constants/error.constant";
import { PatientService } from "../services/patient.service";
import { EmailService } from "../services/email.service";
import { InvoiceService } from "../services/invoice.service";

const router = Router();

router.get("/all", async (request: Request, response: Response) => {
  try {
    const snapshot = await AppointmentService.getAllAppointment();

    if (snapshot.empty) {
      return response.status(200).json({ noRecordFound: true });
    }

    const data = snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return response.status(200).json(data);
  } catch (error: any) {
    ErrorLogService.LogError(error);
    return response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

router.post("/create", async (request: Request, response: Response) => {
  try {
    const data = request.body;
    const subject = process.env.CREATE_APPT_EMAIL_SUBJECT as string;

    await AppointmentService.createAppointment(data);

    const patientPaylod = {
      name: data.patientName,
      dob: data.dob,
      age: data.age,
      gender: data.gender,
      medicalHistory: data.medicalHistory,
      insuranceInfo: data.insuranceInfo,
      civilStatus: data.civilStatus
    }

    const emailPayload = {
      name: data.patientName,
      appointmentDate: data.date,
      appointmentTime: data.time,
      details: data.reason
    }

    const emailContent = await EmailService.GenerateAppointmentConfirmationHTML(emailPayload);
    await PatientService.registerPatient(patientPaylod);
    await EmailService.SendEmail(subject, emailContent, data.email);

    return response.status(201).json({ success: true });
  } catch (error: any) {
    ErrorLogService.LogError(error);
    return response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

router.put("/update", async (request: Request, response: Response) => {
  try {
    const { data } = request.body;

    if (!data || !data.id) {
      return response.status(400).json({
        success: false,
        message: "Missing document ID or data payload."
      });
    }

    await AppointmentService.modifyAppointment(data.id, data);

    return response.status(200).json({ success: true });

  } catch (error: any) {
    ErrorLogService.LogError(error);
    return response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

router.delete("/delete", async (request: Request, response: Response) => {
  try {
    const { id } = request.body
    await AppointmentService.deleteAppointment(id);
    await InvoiceService.deleteInvoice(id);
    return response.status(200).json({ success: true });
  } catch (error: any) {
    ErrorLogService.LogError(error);
    return response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

router.get("/status/:status", async (request: Request, response: Response) => {
  try {
    const { status } = request.params;
    const snapshot = await AppointmentService.getAppointmentsByStatus(status);

    if (snapshot.empty) {
      return response.status(200).json({ noRecordFound: true });
    }

    const data = snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return response.status(200).json(data);
  } catch (error: any) {
    ErrorLogService.LogError(error);
    return response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

router.get("/getTotalAppointments", async (request: Request, response: Response) => {
  try {
    const appointments = await AppointmentService.getAllAppointment();

    const totalNumber = appointments ? appointments.size : 0;

    return response.status(200).json({ totalCount: totalNumber });
  } catch (error) {
    return response.status(500).json({ message: "Failed to get total appointments." });
  }
});

router.post("/getTodayTotalAppoinment", async (request: Request, response: Response) => {
  try {
    const { date } = request.body;
    if (!date) {
      throw new Error("Date is required");
    }

    const total = await AppointmentService.getTodayAppointments(date);
    const totalCount = total ? total.length : 0;

    return response.status(200).json({ totalTodayAppointmentCount: totalCount });
  } catch (error) {
    return response.status(500).json(ErrorMessage.DEFAULT);
  }
})

export default router;
