import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import mongoose from "mongoose";
import IInterviewReport from "@/models/interviewReport";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid ID",
        },
        {
          status: 400,
        }
      );
    }

    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const reportData = await IInterviewReport.findById(id).populate(
      "user",
      "name email"
    );
    
    if (!reportData) {
      return NextResponse.json(
        {
          success: false,
          message: "Interview report not found",
        },
        {
          status: 404,
        }
      );
    }

    if (reportData.user._id.toString() !== session.user.id) {
      return NextResponse.json({ success: false, message: "Unauthorized access" }, { status: 403 });
    }


    return NextResponse.json(
      {
        success: true,
        message: "Interview report fetched successfully",
        data: reportData,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while fetching the interview report",
        error: error,
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      {
        status: 401,
      }
    );
  }
  try {
    const { id } = await params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid ID",
        },
        {
          status: 400,
        }
      );
    }
    await connectDB();
    const report = await IInterviewReport.findById(id);

    if (!report) {
      return NextResponse.json(
        {
          success: false,
          message: "Interview report not found",
        },
        {
          status: 404,
        }
      );
    }

    if (report.user.toString() !== session.user.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized to delete this report",
        },
        {
          status: 403,
        }
      );
    }
    await IInterviewReport.findByIdAndDelete(id);

    return NextResponse.json(
      {
        success: true,
        message: "Interview report deleted successfully",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while validating the ID",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}
