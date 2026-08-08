const User = require("../models/User");
const bcrypt = require("bcryptjs");
// ===============================
// GET PROFILE
// ===============================

exports.getProfile = async (req, res, next) => {
  try {

    const user = await User.findById(req.user._id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });

  } catch (err) {
    next(err);
  }
};


// ===============================
// UPDATE PROFILE
// ===============================

exports.updateProfile = async (req, res, next) => {
  try {

    console.log("========== UPDATE PROFILE ==========");
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    console.log("USER:", req.user?._id);

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Update text fields
    if (req.body) {

      if (req.body.name !== undefined) {
        user.name = req.body.name;
      }

      if (req.body.phone !== undefined) {
        user.phone = req.body.phone;
      }

      if (req.body.address !== undefined) {
        user.address = req.body.address;
      }

      if (req.body.city !== undefined) {
        user.city = req.body.city;
      }

      if (req.body.state !== undefined) {
        user.state = req.body.state;
      }

      if (req.body.pincode !== undefined) {
        user.pincode = req.body.pincode;
      }

      if (req.body.bio !== undefined) {
        user.bio = req.body.bio;
      }
      if (req.user.role === "provider") {
      if (req.body.experience !== undefined) {
        user.experience = Number(req.body.experience);
        }

        if (req.body.serviceArea !== undefined) {
        user.serviceArea = req.body.serviceArea;
        }

        if (req.body.availability !== undefined) {
        user.availability = req.body.availability;
        }

        if (req.body.skills !== undefined) {

            try {

                user.skills = JSON.parse(req.body.skills);

            } catch {

                user.skills = req.body.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean);

            }

        }
    }

    }

    // Update avatar
    if (req.file) {

      user.avatar =
        `/uploads/${req.file.filename}`;

    }

    await user.save();

    const updatedUser =
      await User.findById(user._id)
        .select("-password");

    console.log("UPDATED USER:", updatedUser);

    res.json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });

  } catch (err) {

    console.error("UPDATE PROFILE ERROR:", err);

    next(err);
  }
};

// ===============================
// CHANGE PASSWORD
// ===============================

exports.changePassword = async (req, res, next) => {
  try {

    const {
      currentPassword,
      newPassword,
    } = req.body;

    // Validate required fields
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message:
          "Current password and new password are required",
      });
    }

    // Validate new password length
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message:
          "New password must be at least 6 characters",
      });
    }

    // Get user with password
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Verify current password
    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    // Prevent same password
    const isSamePassword = await bcrypt.compare(
      newPassword,
      user.password
    );

    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        message:
          "New password must be different from current password",
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    user.password = hashedPassword;

    await user.save();

    res.json({
      success: true,
      message: "Password changed successfully",
    });

  } catch (error) {
    next(error);
  }
};