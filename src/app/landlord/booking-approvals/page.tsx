import { redirect } from "next/navigation";

export default function BookingApprovalsRedirect() {
    redirect("/landlord/requests");
}
