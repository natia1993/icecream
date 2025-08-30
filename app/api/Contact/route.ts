import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const transporter = nodemailer.createTransport({
      service: "yahoo",
      auth: {
        user: "natinatsvlishvili@yahoo.com",
        pass: process.env.EMAIL_PASS, // Use a clear env variable name
      },
    });

    const mailForMe = {
      from: `"${body.name}" <${body.email}>`,
      to: "natinatsvlishvili@yahoo.com",
      subject: `Mail from ${body.name}`,
      text: body.text,
    };

    await transporter.sendMail(mailForMe);

    const mailForUser = {
      from: "natinatsvlishvili@yahoo.com",
      to: body.email,
      subject: "Thank you for your response",
      text: `Hi ${body.name}, thanks for reaching out! I’ll get back to you soon.`,
    };

    await transporter.sendMail(mailForUser);

    return new Response(
      JSON.stringify({ message: "Email sent successfully" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return new Response(
      JSON.stringify({ error: "Failed to send email" }),
      { status: 500 }
    );
  }
}
