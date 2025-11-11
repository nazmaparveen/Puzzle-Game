
// import { Score, ScoreResponse } from "@/types/ScoreTypes";
// import { RegisterResponse, User } from "@/types/UserTypes";
import { Score, ScoreResponse } from "@/types/ScoreTypes";
import { RegisterResponse, User } from "@/types/UserTypes";
import { apiClients } from "../config/apiClients"; // <-- ✅ Add this import

// ✅ Register a new user
export const registerUser = (
  email: string,
  username: string,
  password: string
): Promise<RegisterResponse> =>
  apiClients("/users/register", "POST", { email, username, password });

// ✅ Submit a scoreS
export const submitScore = (
  userId: number,
  value: number,
  mode: string
): Promise<ScoreResponse> =>
  apiClients("/scores", "POST", { userId, value, mode });

// ✅ Get top scores
export const getTopScores = (): Promise<Score[]> =>
  apiClients("/scores/top", "GET");

// ✅ Get user details by ID
export const getUserById = (id: number): Promise<User> =>
  apiClients(`/users/${id}`, "GET");
