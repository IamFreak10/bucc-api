"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailController = void 0;
const email_service_1 = require("./email.service");
const triggerSuccessEmail = async (req, res) => {
    try {
        const { email, name } = req.body;
        if (!email || !name) {
            return res
                .status(400)
                .json({ success: false, message: 'Email and Name are required' });
        }
        await email_service_1.emailService.sendUploadReminderMail(email, name);
        return res.status(200).json({
            success: true,
            message: 'Email sent successfully to the user!',
        });
    }
    catch (error) {
        console.error('Email Controller Error:', error);
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.emailController = {
    triggerSuccessEmail,
};
//# sourceMappingURL=email.controller.js.map