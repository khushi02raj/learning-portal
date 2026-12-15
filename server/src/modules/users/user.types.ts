export type SeedUser = {
  name: string;
  email: string;
  password: string;
  role: "manager" | "super_admin";
};
