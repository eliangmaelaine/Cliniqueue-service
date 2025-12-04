import { db } from "../configs/firebase.config";
import { FirebaseCollection } from "../constants/fbcllctn.constant";

export class RevenueService {
  static async GetTotalRevenue() {
    try {
      const revenueCollection = db.collection(FirebaseCollection.REVENUE);
      const snapshot = await revenueCollection.get();

      if (snapshot.empty) {
        return 0;
      }

      let totalRevenue = 0;
      snapshot.forEach((doc) => {
        const data = doc.data();
        const value = Number(data.totalRevenue) || 0;
        totalRevenue += value;
      });

      return totalRevenue;
    } catch (error) {
      throw error;
    }
  }
}
