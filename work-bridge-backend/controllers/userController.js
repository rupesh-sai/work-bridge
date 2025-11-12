import User from "../models/User.js";
import AppError from "../utils/errorHandler.js";

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new AppError("Invalid email or password", 401);
    }
    const token = user.generateJWT();

    res.status(200).json({ token });
  } catch (error) {
    next(error);
  }
};

const signup = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError("Email already in use", 400);
    }
    const newUser = new User({ username, email, password, role });
    await newUser.save();
    const token = newUser.generateJWT();
    res.status(201).json({ token });
  } catch (error) {
    next(error);
  }
};

export { loginUser, signup };
