import { listKeysByUser } from "../../db/store.js";

export async function getUserCredit(userId: string) {
  return getCreditByUser(userId);
}