export function tithe(wage) {
  if (typeof wage !== "number" || wage < 0) {
    throw new Error("Invalid wage amount");
  }
  return wage * 0.1;
}
