import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import dbConnect from "@/lib/db";
import Quotation from "@/models/Quotation";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const quotations = await Quotation.find({ userId: session.user.id }).sort({ createdAt: -1 });
  return NextResponse.json(quotations);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await request.json();
  await dbConnect();

  const newQuotation = new Quotation({
    userId: session.user.id,
    ...data,
  });

  await newQuotation.save();
  return NextResponse.json(newQuotation);
}