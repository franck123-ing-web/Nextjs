import type { NextApiRequest, NextApiResponse } from 'next';
import { findUserByEmail, updateUserPassword } from '../../../utils/userStore';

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

  const user = await findUserByEmail(email); // ← await ajouté
  if (!user) {
    return res.status(404).json({ error: 'Utilisateur non trouvé' });
  }

  const success = await updateUserPassword(email, newPassword); // ← await ajouté
  if (!success) {
    return res.status(500).json({ error: 'Échec de la mise à jour du mot de passe' });
  }

  res.status(200).json({ message: 'Mot de passe réinitialisé avec succès' });
}