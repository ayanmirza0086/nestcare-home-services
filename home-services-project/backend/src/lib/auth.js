import jwt from "jsonwebtoken";

export function signToken(user) {
  const secret = process.env.JWT_SECRET || "change_me";
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      username: user.username,
    },
    secret,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
}

export function verifyToken(token) {
  const secret = process.env.JWT_SECRET || "change_me";
  return jwt.verify(token, secret);
}

