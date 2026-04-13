/**
 * ============================================
 * Auth Service
 * ============================================
 * Business logic for authentication
 */

const User = require('../models/User');
const Worker = require('../models/Worker');
const { generateToken, verifyToken } = require('../utils/generateToken');

class AuthService {
  async userRegister(data) {
    const { name, email, phone, password } = data;
    
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      throw new Error('Email or phone already exists');
    }

    const user = new User({ name, email, phone, password });
    await user.save();

    const token = generateToken({
      id: user._id,
      email: user.email,
      role: 'user',
    });

    return { user: user.toJSON(), token };
  }

  async workerRegister(data) {
    const { name, email, phone, password, specializations } = data;
    
    const existingWorker = await Worker.findOne({ $or: [{ email }, { phone }] });
    if (existingWorker) {
      throw new Error('Email or phone already exists');
    }

    const worker = new Worker({ name, email, phone, password, specializations });
    await worker.save();

    const token = generateToken({
      id: worker._id,
      email: worker.email,
      role: 'worker',
    });

    return { worker: worker.toJSON(), token };
  }

  async userLogin(email, password) {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isValid = await user.comparePassword(password);
    if (!isValid) {
      throw new Error('Invalid email or password');
    }

    const token = generateToken({
      id: user._id,
      email: user.email,
      role: 'user',
    });

    user.lastLogin = new Date();
    await user.save();

    return { user: user.toJSON(), token };
  }

  async workerLogin(email, password) {
    const worker = await Worker.findOne({ email }).select('+password');
    if (!worker) {
      throw new Error('Invalid email or password');
    }

    const isValid = await worker.comparePassword(password);
    if (!isValid) {
      throw new Error('Invalid email or password');
    }

    const token = generateToken({
      id: worker._id,
      email: worker.email,
      role: 'worker',
    });

    worker.lastActiveAt = new Date();
    await worker.save();

    return { worker: worker.toJSON(), token };
  }
}

module.exports = new AuthService();
