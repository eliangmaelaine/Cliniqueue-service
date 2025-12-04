import { Request, Response, NextFunction } from 'express';
import { auth } from '../configs/firebase.config';


export interface AuthRequest extends Request {
  uid?: string;
  token?: any;
}


export async function verifyToken(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }


  const idToken = header.split('Bearer ')[1].trim();
  try {
    const decoded = await auth.verifyIdToken(idToken);
    req.uid = decoded.uid;
    req.token = decoded;
    return next();
  } catch (err) {
    console.error('Error verifying token:', err);
    return res.status(401).json({ error: 'Invalid token' });
  }
}