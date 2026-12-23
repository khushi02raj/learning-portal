import {
  registerStudent,
  loginByPortal,
  REFRESH_TOKEN_TTL_MS,
  getCurrentUserById,
} from "./auth.service.js";
import { refreshSession, logoutSession } from "./auth.service.js";
import env from "../../config/env.js";
import type { RequestHandler, Response } from "express";
import type { AuthResult } from "./auth.types.js";

const sendAuthResponse = (
  res: Response,
  status: number,
  result: AuthResult,
) => {
  const { refreshToken, ...response } = result;

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax",
    path: "/api/v1/auth",
    maxAge: REFRESH_TOKEN_TTL_MS,
  });

  res.status(status).json({ success: true, ...response });
};

const registerStudentHandler: RequestHandler = async (req, res, next) => {
  try {
    const result = await registerStudent(req.body);
    sendAuthResponse(res, 201, result);
  } catch (error) {
    next(error);
  }
};

const loginHandler: RequestHandler = async (req, res, next) => {
  try {
    const result = await loginByPortal(req.body);
    sendAuthResponse(res, 200, result);
  } catch (error) {
    next(error);
  }
};

const refreshHandler: RequestHandler = async (req, res, next) => {
  try {
    if (!env.clientOrigins.includes(req.get("Origin") ?? "")) {
      return res
        .status(403)
        .json({ success: false, message: "Invalid origin" });
    }

    const result = await refreshSession(req.cookies?.refreshToken);
    sendAuthResponse(res, 200, result);
  } catch (error) {
    next(error);
  }
};

const logoutHandler: RequestHandler = async (req, res, next) => {
  try {
    if (!env.clientOrigins.includes(req.get("Origin") ?? "")) {
      return res
        .status(403)
        .json({ success: false, message: "Invalid origin" });
    }

    await logoutSession(req.cookies?.refreshToken);
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: env.nodeEnv === "production",
      sameSite: "lax",
      path: "/api/v1/auth",
    });
    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
};

const meHandler: RequestHandler = async (req, res, next) => {
  try {
    if (!req.auth?.sub) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const user = await getCurrentUserById(req.auth.sub);
    return res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

export {
  registerStudentHandler,
  loginHandler,
  refreshHandler,
  logoutHandler,
  meHandler,
};
