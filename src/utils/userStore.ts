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
//const users: User[] = [];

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

/*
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
*/

// utils/userStore.ts
import { pool } from './db';



export async function createUser(email: string, password: string, name?: string): Promise<User> {
  const passwordHash = bcrypt.hashSync(password, 12);
  const result = await pool.query(
    'INSERT INTO users (email, password_hash, name) VALUES ($1, $2, $3) RETURNING id, email, password_hash, name',
    [email, passwordHash, name || null]
  );
  return {
    id: result.rows[0].id,
    email: result.rows[0].email,
    passwordHash: result.rows[0].password_hash,
    name: result.rows[0].name,
  };
}


export async function findUserByEmail(email: string): Promise<User | null> {
  const result = await pool.query(
    'SELECT id, email, password_hash, name FROM users WHERE email = $1',
    [email]
  );
  if (result.rows.length === 0) return null;
  const row = result.rows[0];
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    name: row.name,
  };
}

export function validatePassword(user: User, password: string): boolean {
  return bcrypt.compareSync(password, user.passwordHash);
}

export async function updateUserPassword(email: string, newPassword: string): Promise<boolean> {
  const passwordHash = bcrypt.hashSync(newPassword, 12);
  const result = await pool.query(
    'UPDATE users SET password_hash = $1 WHERE email = $2',
    [passwordHash, email]
  );
  return result.rowCount > 0;
}

export async function getAllUsers(): Promise<User[]> {

  const result = await pool.query('SELECT id, email, password_hash, name FROM users');
  return result.rows.map((row: { id: any; email: any; password_hash: any; name: any; }) => ({
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    name: row.name,
  }));
}


/*
// --- Version MongoDB ---
export async function createUserDB(email: string, 10;password: string, name?: string) {
  const passwordHash = bcrypt.hashSync(password, 12);
  const user = new UserModel({ email, passwordHash, name });
  await user.save();
  return user;
}
*/

/*
export function findUserByEmail(email: string): User | undefined {
  return users.find(u => u.email === email);
}
*/
/*
// --- Version MongoDB ---
export async function findUserByEmailDB(email: string) {
  return await UserModel.findOne({ email });
}
*/
/*
export function validatePassword(user: User, password: string): boolean {
  return bcrypt.compareSync(password, user.passwordHash);
}

*/
/*
export function updateUserPassword(email: string, newPassword: string): boolean {
  const user = findUserByEmail(email);
  if (!user) return false;
  user.passwordHash = bcrypt.hashSync(newPassword, 12);
  return true;
}
*/
/*
// --- Version MongoDB ---
export async function updateUserPasswordDB(email: string, newPassword: string) {
  const passwordHash = bcrypt.hashSync(newPassword, 12);
  return await UserModel.updateOne({ email }, { passwordHash });
}
*/
/*
export function getAllUsers(): User[] {
  return users;
}
*/