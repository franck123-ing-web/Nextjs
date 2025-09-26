import type { NextApiRequest, NextApiResponse } from 'next';
import { generateToken } from '../../../utils/tokenStore';
import { findUserByEmail, validatePassword } from '../../../utils/userStore';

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

  const user = await findUserByEmail(email); // ← await ajouté

  if (!user) {
    return res.status(401).json({ error: 'Utilisateur non trouvé' });
  }

  const isValid = validatePassword(user, password); // ← déjà synchronisé via bcrypt.compareSync

  if (!isValid) {
    return res.status(401).json({ error: 'Mot de passe incorrect' });
  }

  const token = generateToken({ email: user.email, id: user.id });
  res.status(200).json({ token });
}