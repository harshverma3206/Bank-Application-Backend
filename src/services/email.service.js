require('dotenv').config();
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
            from: `"Bank Application" <${process.env.EMAIL_USER}>`, // sender address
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

async function sendRegisterEmail(userEmail, name) {
    const subject = 'Welcome to Bank Application';
    const text = `Hello ${name}, \n\nThank you for registering at Bank Application. We're excited to have you on board! \n\n Best regards, \n The Bank Application Team.`;
    const html = `<p>Hello ${name}, </p><p>Thank you for registering at Bank Application. We're excited to have you on board!</p><p>Best regards,<br>The Bank Appliacation Team.</p>`;

    await sendEmail(userEmail, subject, text, html);
};

async function sendTransactionEmail(userEmail, name, amount, toAccount) {
    const subject = 'Bank Application - Transaction Successful';

    const text = `Hello ${name},

Your transaction has been completed successfully.

Transaction Details:
Amount: ₹${amount}
Recipient Account: ${toAccount}
Status: Successful

Thank you for banking with us.

Best regards,
The Bank Application Team.`;

    const html = `
        <h2>Transaction Successful!</h2>
        <p>Hello ${name},</p>
        <p>Your transaction has been completed successfully.</p>

        <h3>Transaction Details:</h3>
        <p><strong>Amount:</strong> ₹${amount}</p>
        <p><strong>Recipient Account:</strong> ${toAccount}</p>
        <p><strong>Status:</strong> Successful</p>

        <p>Thank you for banking with us.</p>
        <p>Best regards,<br>The Bank Application Team.</p>
    `;

    await sendEmail(userEmail, subject, text, html);
};

async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
    const subject = 'Bank Application - Transaction Failed';

    const text = `Hello ${name},

Unfortunately, your transaction could not be completed.

Transaction Details:
Amount: ₹${amount}
Recipient Account: ${toAccount}
Status: Failed

If you believe this is an error, please contact our support team.

Best regards,
The Bank Application Team.`;

    const html = `
        <h2>Transaction Failed!</h2>
        <p>Hello ${name},</p>
        <p>Unfortunately, your transaction could not be completed.</p>

        <h3>Transaction Details:</h3>
        <p><strong>Amount:</strong> ₹${amount}</p>
        <p><strong>Recipient Account:</strong> ${toAccount}</p>
        <p><strong>Status:</strong> Failed</p>

        <p>If you believe this is an error, please contact our support team.</p>
        <p>Best regards,<br>The Bank Application Team.</p>
    `;

    await sendEmail(userEmail, subject, text, html);
};

module.exports = {
    sendRegisterEmail,
    sendTransactionEmail,
    sendTransactionFailureEmail
};