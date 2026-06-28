import { NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";
import { generateInterViewReport } from "@/lib/ai";
import IInterviewReport from "@/models/interviewReport";
import { connectDB } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  try {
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

    const formData = await request.formData();
    const file = formData.get("resume") as File;
    const selfDescription = formData.get("selfDescription") as string;
    const jobDescription = formData.get("jobDescription") as string;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: "Resume is required",
        },
        {
          status: 400,
        }
      );
    }
    const fileBuffer = await file.arrayBuffer();
    const pdf = await getDocumentProxy(new Uint8Array(fileBuffer));
    const { text: resumeText } = await extractText(pdf);
    const resumeTextString = Array.isArray(resumeText)
      ? resumeText.join("\n")
      : resumeText;

    const interviewReportAI = await generateInterViewReport({
      resume: resumeTextString,
      jobDescription,
      selfDescription,
    });

    await connectDB();
    // console.log(interviewReportAI);
    // console.log(session);
    // console.log(session?.user);

    const interviewReport = await IInterviewReport.create({
      user: session.user.id,
      title: "Interview Report",
      resume: resumeTextString,
      jobDescription,
      selfDescription,
      ...interviewReportAI,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Interview report generated successfully",
        data: interviewReport,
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
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET(request: Request) {
  try {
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

    await connectDB();
    const reports = await IInterviewReport.find({
      user: session.user.id,
    }).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        message: "Interview reports fetched successfully",
        data: reports,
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
        message: "An error occurred while fetching interview reports",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}
