import type { NextRequest } from "next/server";
import { getBooking } from "@/db/bookings";

// GET /api/bookings/3F9A1C0B
export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/bookings/[code]">,
) {
  const { code } = await ctx.params;
  const booking = await getBooking(code);

  if (!booking) {
    return Response.json(
      { error: "No booking found with that code." },
      { status: 404 },
    );
  }
  return Response.json(booking);
}
