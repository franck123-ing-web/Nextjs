import type { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';

// Simule une base de données utilisateur
import { users } from './signup';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }
  if (req.headers['content-type'] !== 'application/json') {
    return res.status(415).json({ error: 'Type de contenu non supporté' });
  }
  const { email, newPassword } = req.body;
  if (
    !email ||
    !newPassword ||
    typeof email !== 'string' ||
    typeof newPassword !== 'string' ||
    email.length < 5 ||
    newPassword.length < 6 ||
    !/^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(email)
  ) {
    return res.status(400).json({ error: 'Entrées invalides' });
  }
  const user = users.find((u: { email: string; password: string }) => u.email === email);
  if (!user) {
    return res.status(404).json({ error: 'Utilisateur non trouvé' });
  }
  user.password = await bcrypt.hash(newPassword, 12);
  res.status(200).json({ message: 'Mot de passe réinitialisé avec succès' });
}
