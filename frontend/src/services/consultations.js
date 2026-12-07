import { getMyConsultations } from "./api";
export async function getBookings() {
  return getMyConsultations();
}
