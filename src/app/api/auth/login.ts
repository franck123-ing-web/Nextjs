import type { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

type User = { email: string; password: string };
const users: User[] = [];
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
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Utilisateur non trouvé' });
  }
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: 'Mot de passe incorrect' });
  }
  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '1h' });
  res.status(200).json({ token });
}
