import { FirebaseCollection } from "../constants/fbcllctn.constant";
import { AppointmentService } from "../services/appointment.service";
import { InvoiceService } from "../services/invoice.service";
import { Request, Response, Router } from "express";

const router = Router();

router.post('/save', async (request: Request, response: Response) => {
  try {
    const { data } = request.body;
    const result = await InvoiceService.SaveInvoice(data);
    if (result.success) await AppointmentService.updateField(FirebaseCollection.APPOINTMENT, data.id, "hasInvoice", true);
    return response.status(200).json(result)
  } catch (error) {
    return response.status(400).json({ success: false })
  }
})

router.post('/get', async (request: Request, response: Response) => {
  try {
    const data = request.body;
    const result = await InvoiceService.GetInvoice(data.id);
    return response.status(200).json(result);
  } catch (error) {
    return response.status(400).json({ sucess: false })
  }
})

export default router;