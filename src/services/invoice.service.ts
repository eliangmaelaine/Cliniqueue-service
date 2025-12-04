import { ErrorMessage } from "../constants/error.constant";
import { db } from "../configs/firebase.config";
import { FirebaseCollection } from "../constants/fbcllctn.constant";
import { ErrorLogService } from "./errorlogs.service";

export class InvoiceService {
  static async SaveInvoice(invoiceData: any) {
    try {
      const invoice = db.collection(FirebaseCollection.INVOICE);

      await invoice.doc(invoiceData.id).set(invoiceData);
      return ({ success: true });
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error("Unable to save invoice data");
    }
  }

  static async GetInvoice(id: string) {
    try {
      const invoicesRef = db.collection(FirebaseCollection.INVOICE).doc(id);
      const docSnap = await invoicesRef.get();

      if (!docSnap.exists) return null;

      return { ...docSnap.data() };
    } catch (error) {
      console.error("Error getting invoice:", error);
      return null;
    }
  }

  static async deleteInvoice(dataId: string) {
    try {
      if (!dataId) throw new Error("Appointment ID is required");

      const docRef = db.collection(FirebaseCollection.INVOICE).doc(dataId);
      const docSnapshot = await docRef.get();

      if (!docSnapshot.exists) {
        throw new Error(`No invoice found with ID: ${dataId}`);
      }
      await docRef.delete();
      return { success: true };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }
}
