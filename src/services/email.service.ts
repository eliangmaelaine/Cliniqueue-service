import nodemailer from "nodemailer";

export class EmailService {
  static transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.APPEMAIL,
      pass: process.env.APPMAILER,
    },
  });

  static async SendEmail(subject: string, message: string, to: any) {
    try {
      const info = await EmailService.transporter.sendMail({
        from: `"${process.env.APPNAME}" <${process.env.APPEMAIL}>`,
        to: to,
        subject,
        text: message,
        html: `<p>${message}</p>`,
      });

      return { success: true, info };
    } catch (error) {
      console.error("Email sending error:", error);
      return { success: false, error };
    }
  }

  static GenerateAccessRequestHTML(data: any) {
    const requestDate = new Date().toISOString();
    return `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #333;">
        <h2 style="color: #2b6cb0;">New User Access Request</h2>
        <p>A user has requested access to the system with the following information:</p>
        <table style="border-collapse: collapse; width: 100%; margin-top: 10px;">
          <tr>
            <td style="font-weight: bold; padding: 6px; border: 1px solid #ccc;">Email</td>
            <td style="padding: 6px; border: 1px solid #ccc;">${data.email}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 6px; border: 1px solid #ccc;">Request Date</td>
            <td style="padding: 6px; border: 1px solid #ccc;">${requestDate}</td>
          </tr>
        </table>
        <p style="margin-top: 20px;">Please review and approve this request as necessary.</p>
        <p>Thanks,<br/><strong>Dental CliniQueue System</strong></p>
      </div>
    `;
  }

  static GenerateAppointmentConfirmationHTML(data: any) {
    return `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #333;">
      <h2 style="color: #2b6cb0;">Appointment Confirmation</h2>
      <p>Dear <strong>${data.name}</strong>,</p>

      <p>Your appointment has been successfully scheduled with the following details:</p>

      <table style="border-collapse: collapse; width: 100%; margin-top: 10px;">
        <tr>
          <td style="font-weight: bold; padding: 6px; border: 1px solid #ccc;">Patient Name</td>
          <td style="padding: 6px; border: 1px solid #ccc;">${data.name}</td>
        </tr>
        <tr>
          <td style="font-weight: bold; padding: 6px; border: 1px solid #ccc;">Appointment Date</td>
          <td style="padding: 6px; border: 1px solid #ccc;">${data.appointmentDate}</td>
        </tr>
        <tr>
          <td style="font-weight: bold; padding: 6px; border: 1px solid #ccc;">Appointment Time</td>
          <td style="padding: 6px; border: 1px solid #ccc;">${data.appointmentTime}</td>
        </tr>
        <tr>
          <td style="font-weight: bold; padding: 6px; border: 1px solid #ccc;">Details</td>
          <td style="padding: 6px; border: 1px solid #ccc;">${data.details}</td>
        </tr>
      </table>

      <p style="margin-top: 20px;">
        <strong>Note:</strong> Please arrive at least <strong>15 minutes early</strong> to allow time for check-in.
      </p>

      <p>We look forward to seeing you!</p>

      <p>Best regards,<br/><strong>Dental CliniQueue System</strong></p>
    </div>
  `;
  }

}
