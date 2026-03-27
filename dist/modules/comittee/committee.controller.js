"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.committeeController = void 0;
const committee_service_1 = require("./committee.service");
const addMember = async (req, res) => {
    try {
        const result = await committee_service_1.committeeService.addMember(req.body);
        res.status(201).json({
            success: true,
            message: 'Member added successfully',
            data: result,
        });
    }
    catch (err) {
        res
            .status(500)
            .json({ success: false, message: 'Failed to add member', error: err });
    }
};
const getCommittees = async (req, res) => {
    try {
        const result = await committee_service_1.committeeService.getAllCommittees();
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching committees', error: err });
    }
};
const deleteMember = async (req, res) => {
    try {
        const { committeeName, memberId } = req.params;
        const result = await committee_service_1.committeeService.deleteMember(committeeName, memberId);
        res.status(200).json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Delete failed', error: err });
    }
};
const updateMember = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await committee_service_1.committeeService.updateMember(id, req.body);
        res.status(200).json({ success: true, message: 'Updated', data: result });
    }
    catch (err) {
        res
            .status(500)
            .json({ success: false, message: 'Update failed', error: err });
    }
};
// Export e add korish
exports.committeeController = {
    addMember,
    getCommittees,
    deleteMember,
    updateMember,
};
//# sourceMappingURL=committee.controller.js.map