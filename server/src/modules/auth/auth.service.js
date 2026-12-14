const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const User = require("../users/user.model");
const env = require("../../config/env");
const ApiError = require("../../shared/utils/ApiError");

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  portal: z.enum(["student", "manager", "super_admin"]),
});

const signToken = (user) =>
  jwt.sign({ sub: user._id.toString(), role: user.role, email: user.email }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

const registerStudent = async (payload) => {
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

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const loginByPortal = async (payload) => {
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
    throw new ApiError(403, `This account cannot access the ${parsed.portal} portal`);
  }

  const token = signToken(user);

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

module.exports = { registerStudent, loginByPortal };
