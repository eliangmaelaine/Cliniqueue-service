import { db } from '../configs/firebase.config';
import { ErrorMessage } from '../constants/error.constant';

export interface ErrorInormation {
  error?: any;
}

export class ErrorLogService {
  static async LogError(error: ErrorInormation) {
    const { ERROR_SAVING_LOGS } = ErrorMessage;
    try {
      const collectionRef = db.collection('errorLogs');
      collectionRef.add({
        ...error,
        createdDate: new Date().toISOString(),
      });
    } catch (error: any) {
      console.error(error);
      throw new Error(ERROR_SAVING_LOGS);
    }
  }
}
