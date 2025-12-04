import { Router, Request, Response } from 'express';
import dotenv from 'dotenv';
import { LoginService } from '../services/login.service';
import { ErrorMessage } from '../constants/error.constant';
import { ErrorLogService } from '../services/errorlogs.service';

dotenv.config();

const router = Router();

const authToken: Record<string, string> = {};

router.post('/login', async (req: Request, res: Response) => {
  const { CREDS_REQUIRED, DEFAULT, LOGIN_FAILED, LOGIN_SUCCESS } = ErrorMessage;
  const { email, password } = req.body;
  const apiKey = process.env.FIREBASE_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: DEFAULT });
  }

  if (!email || !password) {
    return res.status(400).json({ error: CREDS_REQUIRED });
  }

  try {
    const user = await LoginService.loginUser(email, password, apiKey);

    const sessionToken = user.idToken
    authToken[sessionToken] = user.idToken;

    return res.status(200).json({ user });
  } catch (err: any) {
    ErrorLogService.LogError(err)
    return res.status(400).json({ error: LOGIN_FAILED, message: err.message });
  }
});

export { authToken };
export default router;
