import mongoose from "mongoose";
import bcrypt from "bcrypt";
import validator from "validator";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: [true, "Please provide a username."] },
    email: {
      type: String,
      unique: true,
      validate: [validator.isEmail, "Please provide a correct email."],
      required: [true, "Please provide an email."],
    },
    password: {
      type: String,
      minlength: 6,
      required: [true, "Please provide a password."],
      select: false,
    },
    confirmPassword: {
      type: String,
      required: [true, "Please provide the password."],
      select: false,
      validate: {
        validator: function (value) {
          return this.password === value;
        },
        message: "Passwords do not match.",
      },
    },
    resetPassword: String,
    resetPasswordExpires: Date,
    passwordChangedAt: Date,
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
  this.confirmPassword = undefined;
});

userSchema.pre("save", function () {
  if (!this.isModified("password") || this.isNew) return;
  this.passwordChangedAt = Date.now() - 1000;
});

userSchema.methods.comparePasswords = async function (candidatePassword) {
  const isMatch = await bcrypt.compare(candidatePassword, this.password);
  return isMatch;
};

userSchema.methods.changedPasswordAfter = function (jwtTime) {
  if (!this.passwordChangedAt) return false;
  const changedTimstamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
  return jwtTime < changedTimstamp;
};

export default mongoose.model("User", userSchema);
