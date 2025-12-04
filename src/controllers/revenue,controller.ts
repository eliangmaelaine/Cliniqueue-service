import { RevenueService } from "../services/revenue.service";
import { Router, Request, Response } from "express";

const router = Router();

router.get("/totalRevenue", async (request: Request, response: Response) => {
  try {
    const totalRevenue = await RevenueService.GetTotalRevenue();

    return response.status(200).json({ totalRevenue: totalRevenue });
  } catch (error) {
    return response.status(400).json({ message: error });
  }
})

export default router;