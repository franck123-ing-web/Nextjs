import type { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

type User = { email: string; password: string };
export const users: User[] = [];
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }
  if (req.headers['content-type'] !== 'application/json') {
    return res.status(415).json({ error: 'Type de contenu non supporté' });
  }
  const { email, password } = req.body;
  if (
    !email ||
    !password ||
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    email.length < 5 ||
    password.length < 6 ||
    !/^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(email)
  ) {
    return res.status(400).json({ error: 'Entrées invalides' });
  }
  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(409).json({ error: 'Utilisateur déjà existant' });
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const user = { email, password: hashedPassword };
  users.push(user);
  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '1h' });
  res.status(201).json({ token });
}
