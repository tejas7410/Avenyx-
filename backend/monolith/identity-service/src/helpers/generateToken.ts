import jwt, { Secret, SignOptions } from "jsonwebtoken";

export function generateToken(
  payload: object,
  expiresIn: SignOptions["expiresIn"] = "1d"  // default expiration
): string {
  const secret: Secret | undefined = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }

  const options: SignOptions = { expiresIn };

  try {
    return jwt.sign(payload, secret, options);
  } catch (error) {
    console.error("Failed to generate JWT token:", error);
    throw error;
  }
}
