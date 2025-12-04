import { ErrorMessage } from '../constants/error.constant';
import { db } from '../configs/firebase.config';
import { ErrorLogService } from './errorlogs.service';
import { FirebaseCollection } from '../constants/fbcllctn.constant';

export class AppointmentService {
  static async getAllAppointment() {
    try {
      const appointmentCollection = await db
        .collection(FirebaseCollection.APPOINTMENT)
        .get();

      return appointmentCollection;
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error("Failed to fetch appointments");
    }
  }


  static async createAppointment(appointmentData: any) {
    try {
      const collectionRef = db.collection(FirebaseCollection.APPOINTMENT);

      await collectionRef.add({
        ...appointmentData,
        createdDate: new Date().toISOString()
      });

      return ({ success: true });
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }

  static async modifyAppointment(docId: string, appointmentData: any) {
    try {
      const docRef = db.collection(FirebaseCollection.APPOINTMENT).doc(docId);

      const docSnap = await docRef.get();

      if (!docSnap.exists) {
        throw new Error("Document does not exist.");
      }

      await docRef.update({
        ...appointmentData,
      });

      return { success: true };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }


  static async deleteAppointment(dataId: string) {
    try {
      if (!dataId) throw new Error("Appointment ID is required");

      const docRef = db.collection(FirebaseCollection.APPOINTMENT).doc(dataId);
      const docSnapshot = await docRef.get();

      if (!docSnapshot.exists) {
        throw new Error(`No appointment found with ID: ${dataId}`);
      }
      await docRef.delete();
      return { success: true };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }

  static async getAppointmentsByStatus(status: string) {
    try {
      const collectionRef = db.collection(FirebaseCollection.APPOINTMENT);
      const snapshot = await collectionRef.where("status", "==", status).get();
      return snapshot;
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }

  static async getTodayAppointments(date: any) {
    try {
      const patientCollection = await db
        .collection(FirebaseCollection.APPOINTMENT)
        .where("date", "==", date)
        .get();

      return patientCollection.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(`Error retrieving patients for date ${date}`);
    }
  }

  static async updateField(firebaseData: any, docId: string, key: string, value: any) {
    try {
      if (!docId) throw new Error("Appointment ID is required");
      if (!key) throw new Error("Field key is required");

      const docRef = db.collection(firebaseData).doc(docId);
      const docSnap = await docRef.get();

      if (!docSnap.exists) {
        throw new Error("Document does not exist.");
      }

      await docRef.update({
        [key]: value
      });

      return { success: true };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }

}