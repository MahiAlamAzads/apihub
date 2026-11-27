import { getCreditByUser, listKeysByUser } from "../../db/store.js";

export async function getUserCredit(userId: string) {
    //   return getCreditByUser(userId);
    return { balance: 4.93 };
}
