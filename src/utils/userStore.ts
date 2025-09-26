// src/utils/userStore.ts
// Centralized user management for easy future DB integration

import bcrypt from 'bcryptjs';

export type User = {
  id: string;
  email: string;
  passwordHash: string;
  name?: string;
};


// In-memory user store (démo)
const users: User[] = [];

/*
// --- Exemple MongoDB avec mongoose ---
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  name: String,
});

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);
*/


export function createUser(email: string, password: string, name?: string): User {
  const passwordHash = bcrypt.hashSync(password, 12);
  const user: User = {
    id: Math.random().toString(36).slice(2),
    email,
    passwordHash,
    name,
  };
  users.push(user);
  return user;
}

/*
// --- Version MongoDB ---
export async function createUserDB(email: string, password: string, name?: string) {
  const passwordHash = bcrypt.hashSync(password, 12);
  const user = new UserModel({ email, passwordHash, name });
  await user.save();
  return user;
}
*/


export function findUserByEmail(email: string): User | undefined {
  return users.find(u => u.email === email);
}

/*
// --- Version MongoDB ---
export async function findUserByEmailDB(email: string) {
  return await UserModel.findOne({ email });
}
*/

export function validatePassword(user: User, password: string): boolean {
  return bcrypt.compareSync(password, user.passwordHash);
}


export function updateUserPassword(email: string, newPassword: string): boolean {
  const user = findUserByEmail(email);
  if (!user) return false;
  user.passwordHash = bcrypt.hashSync(newPassword, 12);
  return true;
}

/*
// --- Version MongoDB ---
export async function updateUserPasswordDB(email: string, newPassword: string) {
  const passwordHash = bcrypt.hashSync(newPassword, 12);
  return await UserModel.updateOne({ email }, { passwordHash });
}
*/

export function getAllUsers(): User[] {
  return users;
}
