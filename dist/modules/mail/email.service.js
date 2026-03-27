"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const mail_template_1 = require("./mail.template");
const transporter = nodemailer_1.default.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});
const sendUploadReminderMail = async (userEmail, userName, bookingDetails) => {
    const mailOptions = {
        from: `"Grmsa Team" <${process.env.EMAIL_USER}>`,
        to: userEmail,
        subject: 'Payment Successful! 🎉 Your Invoice & Next Steps',
        html: (0, mail_template_1.getBaseEmailTemplate)({
            userName,
            title: 'Payment Successful!',
            description: 'আপনার পেমেন্টটি সফল হয়েছে। নিচে আপনার ইনভয়েস ডিটেইলস দেওয়া হলো। দ্রুত ডকুমেন্টগুলো আপলোড করে আপনার সিট নিশ্চিত করুন।',
            buttonText: '🚀 Upload Documents Now',
            buttonLink: `${process.env.FRONTEND_URL}/dashboard/upload`,
            invoiceDetails: bookingDetails
                ? {
                    txnId: bookingDetails.transaction_id,
                    totalAmount: bookingDetails.total_amount,
                    roomId: bookingDetails.room_id,
                }
                : null,
        }),
    };
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log(`--- DEBUG: Email sent! MessageId: ${info.messageId} ---`);
        return info;
    }
    catch (error) {
        console.error('Email Error:', error);
        throw error;
    }
};
const sendWelcomeMail = async (userEmail, userName) => {
    //!todo: welcome mail logic
};
exports.emailService = {
    sendUploadReminderMail,
    sendWelcomeMail,
};
//# sourceMappingURL=email.service.js.map