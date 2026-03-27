import { Request, Response } from 'express';
import { committeeService } from './committee.service';

const addMember = async (req: Request, res: Response) => {
  try {
    const result = await committeeService.addMember(req.body);
    res.status(201).json({
      success: true,
      message: 'Member added successfully',
      data: result,
    });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: 'Failed to add member', error: err });
  }
};

const getCommittees = async (req: Request, res: Response) => {
  try {
    const result = await committeeService.getAllCommittees();
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching committees', error: err });
  }
};

const deleteMember = async (req: Request, res: Response) => {
  try {
    const { committeeName, memberId } = req.params;
    const result = await committeeService.deleteMember(
      committeeName as string,
      memberId as string
    );
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Delete failed', error: err });
  }
};

const updateMember = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await committeeService.updateMember(id as string, req.body);
    res.status(200).json({ success: true, message: 'Updated', data: result });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: 'Update failed', error: err });
  }
};

// Export e add korish
export const committeeController = {
  addMember,
  getCommittees,
  deleteMember,
  updateMember,
};
