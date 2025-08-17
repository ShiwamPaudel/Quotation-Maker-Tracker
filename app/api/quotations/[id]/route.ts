import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import dbConnect from "@/lib/db";
import Quotation from "@/models/Quotation";
import { authOptions } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { status } = await request.json();
  await dbConnect();

  const updatedQuotation = await Quotation.findOneAndUpdate(
    { _id: params.id, userId: session.user.id },
    { status },
    { new: true }
  );

  if (!updatedQuotation) {
    return NextResponse.json({ error: "Quotation not found" }, { status: 404 });
  }

  return NextResponse.json(updatedQuotation);
}