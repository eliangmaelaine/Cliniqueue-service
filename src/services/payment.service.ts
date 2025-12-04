import { db } from "../configs/firebase.config";
import { ErrorLogService } from "./errorlogs.service";
import { FirebaseCollection } from "../constants/fbcllctn.constant";

export class PaymentService {
  static async RecordPayment(data: any) {
    try {
      const paymentRef = await db.collection(FirebaseCollection.REVENUE);

      await paymentRef.doc(data.id).set(data);
      return ({ success: true });
    } catch (error: any) {
      ErrorLogService.LogError(error)
      throw new Error("Unable to record payment.")
    }
  }
}