import axios from 'axios';

export interface LoginResponse {
  uid: string;
  email: string;
  idToken: string;
  refreshToken: string;
  expiresIn: string;
}

export class LoginService {
  static async loginUser(email: string, password: string, apiKey: string): Promise<LoginResponse> {
    try {
      const response = await axios.post(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`,
        {
          email,
          password,
          returnSecureToken: true,
        }
      );
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.error?.message || error.message || 'Unknown error';
      throw new Error(message);
    }

  }
}
