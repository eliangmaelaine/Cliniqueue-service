import { FirebaseCollection } from '../constants/fbcllctn.constant';
import { admin, db } from '../configs/firebase.config';
import { IInternalUser } from '../interfaces/user.interface';
import { ErrorLogService } from './errorlogs.service';

export class UserService {
  static async registerInternalUser(userData: any) {
    try {
      const collectionRef = db.collection(FirebaseCollection.INTERNAL_USERS);

      await collectionRef.add({
        ...userData,
        requestDate: new Date().toISOString()
      })

    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error("Failed to register user");
    }
  }

  static async getInternalUserData(userId: string) {
    try {
      const usersRef = db.collection(FirebaseCollection.INTERNAL_USERS);
      const dataQuery = await usersRef.where("id", "==", userId).get();

      if (dataQuery.empty) {
        return null;
      }

      const userData = dataQuery.docs[0].data() as IInternalUser;
      return userData;
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error("Error retrieving user data.");
    }
  }

  static async editInternalUserData(userId: string, userData: any) {
    try {
      const userRef = db.collection(FirebaseCollection.INTERNAL_USERS);
      const snapshot = await userRef.where("id", "==", userId).limit(1).get();

      if (snapshot.empty) {
        throw new Error("User does not exist.");
      }

      const docRef = snapshot.docs[0].ref;

      await docRef.update({
        ...userData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      return { success: true };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error("An error occurred while updating user data.");
    }
  }

  static async requestInternalAccess(data: any) {
    try {
      const userRef = db.collection(FirebaseCollection.REQUEST_ACCESS);

      const existing = await userRef
        .where("email", "==", data.email)
        .limit(1)
        .get();

      if (!existing.empty) {
        return { ifExist: true };
      }

      await userRef.add({
        ...data,
        requestDate: new Date().toISOString()
      });

      return { ifExist: false };
    } catch (error: any) {
      ErrorLogService.LogError(error);
      throw new Error("Failed to create request");
    }
  }

}
