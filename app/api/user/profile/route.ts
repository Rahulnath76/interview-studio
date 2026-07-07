import { NextResponse, NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/user";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { extractText, getDocumentProxy } from "unpdf";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();
    const user = await User.findById(session.user.id);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        name: user.name,
        email: user.email,
        resumeFileName: user.resumeFileName || null,
        hasResume: !!user.resumeText,
      },
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("resume") as File;

    if (!file || file.type !== "application/pdf") {
      return NextResponse.json(
        { success: false, message: "Please upload a valid PDF resume." },
        { status: 400 }
      );
    }

    // Parse the PDF
    const fileBuffer = await file.arrayBuffer();
    const pdf = await getDocumentProxy(new Uint8Array(fileBuffer));
    const { text: resumeText } = await extractText(pdf);
    const resumeTextString = Array.isArray(resumeText)
      ? resumeText.join("\n")
      : resumeText;

    if (!resumeTextString || resumeTextString.trim() === "") {
      return NextResponse.json(
        { success: false, message: "Could not extract text from this PDF resume." },
        { status: 400 }
      );
    }

    await connectDB();
    const user = await User.findByIdAndUpdate(
      session.user.id,
      {
        resumeText: resumeTextString,
        resumeFileName: file.name,
      },
      { new: true }
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Resume updated successfully",
      data: {
        resumeFileName: user.resumeFileName,
        hasResume: true,
      },
    });
  } catch (error) {
    console.error("Error updating resume:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
