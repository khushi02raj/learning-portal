import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import User from "../users/user.model.js";
import env from "../../config/env.js";
import ApiError from "../../shared/utils/ApiError.js";
import crypto from "node:crypto";
import RefreshToken from "./refreshToken.model.js";
import type { SessionUser } from "./auth.types.js";

const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const createRefreshToken = async (user: SessionUser) => {
  const token = crypto.randomBytes(32).toString("base64url");
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  // Create and store a new refresh token for the user
  await RefreshToken.create({
    user: user._id,
    tokenHash,
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
  });

  return token;
};
const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  portal: z.enum(
    ["student", "manager", "super_admin"],
    "Select a valid portal",
  ),
});

const signToken = (user: SessionUser) =>
  jwt.sign(
    { sub: user._id.toString(), role: user.role, email: user.email },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"],
    },
  );

const registerStudent = async (payload: unknown) => {
  const parsed = registerSchema.parse(payload);
  const existing = await User.findOne({ email: parsed.email });

  if (existing) {
    throw new ApiError(409, "Email already registered");
  }

  const hashedPassword = await bcrypt.hash(parsed.password, 10);
  const user = await User.create({
    name: parsed.name,
    email: parsed.email,
    password: hashedPassword,
    role: "student",
  });

  const token = signToken(user);
  const refreshToken = await createRefreshToken(user);

  return {
    token,
    refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const loginByPortal = async (payload: unknown) => {
  const parsed = loginSchema.parse(payload);
  const user = await User.findOne({ email: parsed.email });

  if (!user || !user.isActive) {
    throw new ApiError(401, "Invalid credentials");
  }

  const passwordMatches = await bcrypt.compare(parsed.password, user.password);
  if (!passwordMatches) {
    throw new ApiError(401, "Invalid credentials");
  }

  if (user.role !== parsed.portal) {
    throw new ApiError(
      403,
      `This account cannot access the ${parsed.portal} portal`,
    );
  }

  const token = signToken(user);

  return {
    token,
    refreshToken: await createRefreshToken(user),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const refreshSession = async (refreshToken: unknown) => {
  if (
    typeof refreshToken !== "string" ||
    !/^[A-Za-z0-9_-]{43}$/.test(refreshToken)
  ) {
    throw new ApiError(401, "Invalid refresh token");
  }

  const tokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");
  const session = await RefreshToken.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  });

  if (!session) throw new ApiError(401, "Invalid or expired refresh token");

  const user = await User.findById(session.user);
  if (!user || !user.isActive) throw new ApiError(401, "Invalid refresh token");

  const newRefreshToken = crypto.randomBytes(32).toString("base64url");
  const newHash = crypto
    .createHash("sha256")
    .update(newRefreshToken)
    .digest("hex");

  const rotated = await RefreshToken.findOneAndUpdate(
    { _id: session._id, tokenHash, expiresAt: { $gt: new Date() } },
    {
      $set: {
        tokenHash: newHash,
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
      },
    },
    { new: true },
  );

  if (!rotated) throw new ApiError(401, "Refresh token already used");

  return {
    token: signToken(user),
    refreshToken: newRefreshToken,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  };
};

const logoutSession = async (refreshToken: unknown) => {
  if (typeof refreshToken !== "string") return;

  const tokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");
  await RefreshToken.deleteOne({ tokenHash });
};

const getCurrentUserById = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user || !user.isActive) {
    throw new ApiError(401, "Invalid or inactive account");
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};
export {
  registerStudent,
  loginByPortal,
  REFRESH_TOKEN_TTL_MS,
  refreshSession,
  logoutSession,
  getCurrentUserById,
};
