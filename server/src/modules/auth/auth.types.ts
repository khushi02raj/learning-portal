import type { Types } from "mongoose";
import type { JwtPayload } from "jsonwebtoken";
import type { loginByPortal } from "./auth.service.js";

export type SessionUser = {
  _id: Types.ObjectId;
  role: string;
  email: string;
};

//describes the information we expect inside a verified JWT
export type AuthClaims = JwtPayload & {
  sub: string;
  role: string;
};

export type AuthResult = Awaited<ReturnType<typeof loginByPortal>>;

declare global {
  namespace Express {
    interface Request {
      auth?: AuthClaims;
    }
  }
}
