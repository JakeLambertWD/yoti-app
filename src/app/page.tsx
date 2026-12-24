import { redirect } from "next/navigation";

// There's no landing page yet, so send visitors straight to booking.
export default function Home() {
  redirect("/book");
}
