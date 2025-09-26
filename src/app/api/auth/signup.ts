import type { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import { createUser, findUserByEmail } from '../../../utils/userStore';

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

  const userExists = await findUserByEmail(email);
  if (userExists) {
    return res.status(409).json({ error: 'Utilisateur déjà existant' });
  }

  // Crée l'utilisateur en base (le hash est géré dans userStore)
  const user = await createUser(email, password);

  // Génère un token JWT
  const token = jwt.sign({ email: user.email, id: user.id }, JWT_SECRET, { expiresIn: '1h' });

  res.status(201).json({ token });
}