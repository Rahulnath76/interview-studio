import { connectDB } from "@/lib/db";
import User from "@/models/user";
import bcrypt from "bcryptjs";
import { SignUpSchema } from "@/schemas/signUpSchema";
import { z } from "zod";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();
    const validation = SignUpSchema.safeParse(body);

    if (!validation.success) {

      return Response.json(
        {
          success: false,
          error: z.flattenError(validation.error),
        },
        {
          status: 400,
        }
      );
    }

    const { name, email, password } = validation.data;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return Response.json(
        {
          success: false,
          error: {
            email: ["Email already in use"],
          },
        },
        {
          status: 400,
        }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      provider: "credentials",
    });

    return Response.json(
      {
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
      {
        status: 201,
      }
    );
  } catch(error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}
