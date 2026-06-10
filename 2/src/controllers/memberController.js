const User = require('../models/User');
const AppError = require('../utils/AppError');

exports.getAllMembers = async (req, res, next) => {
  try {
    const members = await User.find({ role: 'member' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: members.length,
      members,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateMemberStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['active', 'suspended'].includes(status)) {
      return next(new AppError('Status must be active or suspended', 400));
    }

    const member = await User.findById(req.params.id);

    if (!member) {
      return next(new AppError('Member not found', 404));
    }

    if (member.role !== 'member') {
      return next(new AppError('Only member accounts can be suspended or activated', 400));
    }

    member.status = status;
    await member.save();

    res.json({
      success: true,
      message: `Member ${status === 'active' ? 'activated' : 'suspended'} successfully`,
      member: {
        id: member._id,
        name: member.name,
        email: member.email,
        role: member.role,
        status: member.status,
      },
    });
  } catch (error) {
    next(error);
  }
};
