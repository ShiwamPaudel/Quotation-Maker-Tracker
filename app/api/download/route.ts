import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filePath = searchParams.get("path");

  if (!filePath) {
    return NextResponse.json(
      { error: "File path is required" },
      { status: 400 }
    );
  }

  try {
    // In a real implementation, you would:
    // 1. Verify the user has permission to access this file
    // 2. Get the file from your storage system (local filesystem, S3, etc.)
    // For this example, we'll assume files are stored in the public/quotations folder

    const fullPath = path.join(process.cwd(), "public", "quotations", filePath);
    const fileData = fs.readFileSync(fullPath);

    return new NextResponse(fileData, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filePath}"`,
      },
    });
  } catch (error) {
    console.error("Download error:", error);
    return NextResponse.json(
      { error: "File not found" },
      { status: 404 }
    );
  }
}