import { FirebaseCollection } from "../constants/fbcllctn.constant";
import { AppointmentService } from "../services/appointment.service";
import { PaymentService } from "../services/payment.service";
import { Request, Response, Router } from "express";

const router = Router();

router.post('/', async (request: Request, response: Response) => {
  try {
    const { data } = request.body;
    const result = await PaymentService.RecordPayment(data);
    if (result.success) await AppointmentService.updateField(FirebaseCollection.INVOICE, data.id, "paid", true);
    return response.status(200).json({ success: true });
  } catch (error) {
    return response.status(400).json({ success: false })
  }
})

export default router;