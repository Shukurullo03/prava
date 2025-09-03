import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export async function registerService(data) {
  const { firstName, lastName, phone, password,role } = data;

  const existing = await User.findOne({ where: { phone } });
  if (existing) throw new Error('Bu telefon raqam bilan foydalanuvchi mavjud');

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    firstName,
    lastName,
    phone,
    password: hashedPassword,
    role:role || 'user'
  });

  return newUser;
}

export async function loginService(data) {
  const { phone, password } = data;

  const user = await User.findOne({ where: { phone } });
  if (!user) throw new Error('Foydalanuvchi topilmadi');

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Parol noto‘g‘ri');

  const token = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '1d' }
  );

  return token;
}

export async function getMeService(userId) {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ['password'] }
  });
  return user;
}
