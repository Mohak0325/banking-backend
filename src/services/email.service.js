const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"From Banking Service" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

async function sendRegistrationEmail(userEmail, name) {
  
  const subject = 'Welcome Aboard! 🎉';

  const text = `Hello ${name},

  Welcome to Our Service!

  Thank you for registering with us. We're excited to have you on board!

  Your account has been successfully created, and you're all set to get started.

  We look forward to being a part of your journey. If you have any questions or need assistance, feel free to reach out to our support team.

  Thank you for choosing us!

  Best regards,
  The Team`;

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Our Service</title>
  </head>
  <body style="
    margin: 0;
    padding: 0;
    background-color: #f4f6f9;
    font-family: Arial, Helvetica, sans-serif;
    color: #333333;
  ">

    <table width="100%" cellpadding="0" cellspacing="0"
      style="background-color: #f4f6f9; padding: 40px 15px;">
      <tr>
        <td align="center">

          <table width="100%" cellpadding="0" cellspacing="0"
            style="
              max-width: 600px;
              background-color: #ffffff;
              border-radius: 12px;
              overflow: hidden;
            ">

            <!-- Header -->
            <tr>
              <td align="center"
                style="
                  background-color: #2563eb;
                  padding: 35px 20px;
                  color: #ffffff;
                ">
                <h1 style="
                  margin: 0;
                  font-size: 28px;
                  font-weight: bold;
                ">
                  Welcome Aboard! 🎉
                </h1>
                <p style="
                  margin: 10px 0 0;
                  font-size: 15px;
                  color: #dbeafe;
                ">
                  We're happy to have you with us.
                </p>
              </td>
            </tr>

            <!-- Email Content -->
            <tr>
              <td style="padding: 35px 30px;">

                <h2 style="
                  margin: 0 0 20px;
                  font-size: 21px;
                  color: #1e293b;
                ">
                  Hello ${name},
                </h2>

                <p style="
                  font-size: 15px;
                  line-height: 1.7;
                  color: #475569;
                ">
                  Thank you for registering with our service!
                  We're excited to have you on board.
                </p>

                <p style="
                  font-size: 15px;
                  line-height: 1.7;
                  color: #475569;
                ">
                  Your account has been successfully created,
                  and you're all set to get started.
                  We hope you enjoy exploring everything
                  we have to offer.
                </p>

                <!-- Highlight Box -->
                <div style="
                  background-color: #eff6ff;
                  border-left: 4px solid #2563eb;
                  padding: 15px 18px;
                  margin: 25px 0;
                  border-radius: 4px;
                ">
                  <p style="
                    margin: 0;
                    font-size: 14px;
                    line-height: 1.6;
                    color: #1e40af;
                  ">
                    We're here to make your experience
                    simple, smooth, and enjoyable.
                    If you need any help, our support
                    team is always happy to assist.
                  </p>
                </div>

                <p style="
                  font-size: 15px;
                  line-height: 1.7;
                  color: #475569;
                ">
                  Thank you for choosing us.
                  We look forward to being a part of your journey!
                </p>

                <p style="
                  margin-top: 30px;
                  font-size: 15px;
                  line-height: 1.6;
                  color: #334155;
                ">
                  Best regards,<br>
                  <strong style="color: #2563eb;">
                    The Team
                  </strong>
                </p>

              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td align="center"
                style="
                  background-color: #f8fafc;
                  padding: 20px;
                  border-top: 1px solid #e2e8f0;
                ">
                <p style="
                  margin: 0;
                  font-size: 12px;
                  color: #94a3b8;
                ">
                  © ${new Date().getFullYear()} Our Service.
                  All rights reserved.
                </p>
                <p style="
                  margin: 8px 0 0;
                  font-size: 12px;
                  color: #94a3b8;
                ">
                  This is an automated welcome email.
                  Please do not reply directly.
                </p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;



  await sendEmail(userEmail, subject, text, html);
}



module.exports = {  sendRegistrationEmail };