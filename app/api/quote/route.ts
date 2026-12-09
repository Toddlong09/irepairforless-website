import { Resend } from "resend";
import { NextResponse } from "next/server";
import twilio from "twilio";

const resend = new Resend(process.env.RESEND_API_KEY);

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      phone,
      email,
      city,
      zipCode,
      servicePreference,
      device,
      model,
      modelNumber,
      repair,
      description,
    } = body;

    // Required fields
    if (
      !name ||
      !phone ||
      !city ||
      !zipCode ||
      !servicePreference ||
      !device ||
      !model ||
      !repair ||
      ((device === "iPad" || device === "MacBook") && !/^A[0-9]{4}$/.test(modelNumber || ""))
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    // -------------------------
    // SEND EMAIL
    // -------------------------

    const { error: emailError } = await resend.emails.send({
      from: "iRepairForLess Quotes <quotes@irepairforless.com>",

      to: ["irepairforless@gmail.com"],

      replyTo: email || undefined,

      subject: `New Repair Quote - ${model} - ${name}`,

      html: `
        <div
          style="
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: auto;
            color: #18181b;
          "
        >
          <h1 style="color: #dc2626;">
            New iRepairForLess Quote Request
          </h1>

          <p>
            A customer submitted a repair quote request from
            iRepairForLess.com.
          </p>

          <hr />

          <h2>Customer Information</h2>

          <p>
            <strong>Name:</strong> ${name}
          </p>

          <p>
            <strong>Phone:</strong>
            <a href="tel:${phone}">
              ${phone}
            </a>
          </p>

          <p>
            <strong>Email:</strong>
            ${email || "Not provided"}
          </p>

          <hr />

          <h2>Customer Location</h2>

          <p>
            <strong>City:</strong>
            ${city}
          </p>

          <p>
            <strong>ZIP Code:</strong>
            ${zipCode}
          </p>

          <hr />

          <h2>Service Preference</h2>

          <p>
            <strong>Preferred Service Option:</strong>
            ${servicePreference}
          </p>

          <hr />

          <h2>Repair Information</h2>

          <p>
            <strong>Device Type:</strong>
            ${device}
          </p>

          <p>
            <strong>Device Model:</strong>
            ${model}
          </p>

          <p>
            <strong>Model Number:</strong>
            ${modelNumber || "Not provided"}
          </p>

          <p>
            <strong>Repair Needed:</strong>
            ${repair}
          </p>

          <p>
            <strong>Description:</strong>
            <br />
            ${description || "No additional description provided."}
          </p>

          <hr />

          <p
            style="
              color: #71717a;
              font-size: 13px;
            "
          >
            Submitted through iRepairForLess.com
          </p>
        </div>
      `,
    });

    if (emailError) {
      console.error("Resend error:", emailError);

      return NextResponse.json(
        { error: "Unable to send quote request." },
        { status: 500 }
      );
    }

    // -------------------------
    // SEND SMS
    // -------------------------
    // Twilio remains in place for later.
    // SMS failure will not stop the quote
    // request or email from succeeding.

    try {
      if (
        process.env.TWILIO_ACCOUNT_SID &&
        process.env.TWILIO_AUTH_TOKEN &&
        process.env.TWILIO_PHONE_NUMBER &&
        process.env.MY_PHONE_NUMBER
      ) {
        await twilioClient.messages.create({
          body:
            `New iRepairForLess Quote!\n\n` +
            `Customer: ${name}\n` +
            `Phone: ${phone}\n` +
            `Location: ${city}, ${zipCode}\n` +
            `Service: ${servicePreference}\n` +
            `Device: ${model}\n` +
            `Model Number: ${modelNumber || "Not provided"}\n` +
            `Repair: ${repair}\n\n` +
            `Check your email for full details.`,

          from: process.env.TWILIO_PHONE_NUMBER,

          to: process.env.MY_PHONE_NUMBER,
        });
      }
    } catch (smsError) {
      console.error("Twilio SMS error:", smsError);

      // Do not fail the customer's quote
      // submission if SMS cannot be delivered.
    }

    return NextResponse.json({
      success: true,
      message: "Quote request sent successfully.",
    });
  } catch (error) {
    console.error("Quote API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}