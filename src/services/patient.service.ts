import { ErrorMessage } from '../constants/error.constant';
import { admin, db } from '../configs/firebase.config';
import { ErrorLogService } from './errorlogs.service';
import { FirebaseCollection } from '../constants/fbcllctn.constant';
import { IPatient } from '../interfaces/patient.interface';

export class PatientService {
  static async getAllPatients() {
    try {
      let patientCollection: any;
      return patientCollection = await db.collection(FirebaseCollection.PATIENTS).get();
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error("Error retrieving patients' data");
    }
  }

  static async registerPatient(patientData: IPatient) {
    try {
      const patientRef = db.collection(FirebaseCollection.PATIENTS);

      const nameToCheck = patientData.name.toUpperCase();

      const existingPatientSnapshot = await patientRef
        .where("name", "==", nameToCheck)
        .get();

      if (!existingPatientSnapshot.empty) {
        return;
      }

      await patientRef.add({
        ...patientData,
        createdDate: new Date().toISOString(),
      });

      return { success: true };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }


  static async modifyPatientData(patientId: string, patientData: any) {
    try {
      const patientRef = db.collection(FirebaseCollection.PATIENTS);

      const snapshot = await patientRef.where("_id", "==", patientId).limit(1).get();

      if (snapshot.empty) {
        throw new Error("Patient does not exist.");
      }

      const docRef = snapshot.docs[0].ref;

      await docRef.update({
        ...patientData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      return { success: true };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }

  static async deletePatient(patiendId: string) {
    try {
      if (!patiendId) throw new Error("Patient ID is required");

      const docRef = db.collection(FirebaseCollection.PATIENTS).doc(patiendId);
      const docSnapshot = await docRef.get();

      if (!docSnapshot.exists) {
        throw new Error(`No appointment found with ID: ${patiendId}`);
      }
      await docRef.delete();
      return { success: true };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error(ErrorMessage.CONTACT_ADMIN);
    }
  }
}