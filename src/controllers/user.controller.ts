import { Router, Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { ErrorMessage } from '../constants/error.constant';
import { EmailService } from '../services/email.service';

const router = Router();

router.post("/register", async (request: Request, response: Response) => {
  try {
    await UserService.registerInternalUser(request.body);
    return response.status(201).json({ message: "User registered successfully." });

  } catch (error) {
    console.error("Registration error:", error);

    if (error instanceof Error) {
      return response.status(500).json({ message: "Internal server error during registration." });
    }

    return response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

router.post("/user-data", async (request: Request, response: Response) => {
  try {
    const { id } = request.body;
    const internalUserData = await UserService.getInternalUserData(id);

    if (!internalUserData) {
      return response.status(200).json({ incomplete: true });
    }

    return response.status(200).json(internalUserData);
  } catch (error) {
    response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
})

router.put("/update-user", async (request: Request, response: Response) => {
  try {
    const id = request.body.id;
    const userData = request.body;

    await UserService.editInternalUserData(id, userData);
    response.status(200).json({ message: "User updated successfully." });
  } catch (error: any) {
    response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
});

router.post("/request", async (request: Request, response: Response) => {
  try {
    const requestResponse = await UserService.requestInternalAccess(request.body);

    if (requestResponse.ifExist) {
      return response.status(200).json({ requestSent: true });
    } else {
      const htmlMessage = await EmailService.GenerateAccessRequestHTML(request.body);

      await EmailService.SendEmail(
        process.env.EMAILSUBJECT as string,
        htmlMessage,
        process.env.EMAIL_RECIPIENTS as string
      );

      response.status(200).json({ success: true });
    }
  } catch (error) {
    response.status(400).json({ message: ErrorMessage.DEFAULT });
  }
})

export default router;
