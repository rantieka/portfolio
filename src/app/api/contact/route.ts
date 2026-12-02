import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the highlighted fields and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Ready to connect to Resend, Nodemailer, or Formspree in production.
    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! Your message has been received.",
        data: {
          name: parsed.data.name,
          submittedAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your message right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
