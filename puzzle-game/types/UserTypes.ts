export interface User {
  id: number;
  email: string;
  username: string;
}

export interface RegisterResponse {
  message: string;
  user: User;
}
