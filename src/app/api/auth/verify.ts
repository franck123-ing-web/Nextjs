import type { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
/*
import {createUser, findUserByEmail} from '../../../utils/userStore'
const decoded = jwt.verify(tokenize, JWT_SECRET);
const user = findUserByEmail(decoded.email);
if (!user) {
  return res.status(404).json({valid : false, error: "utilisateur introuvable"});

}
  */
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }
  const { token } = req.body;
  if (!token) {
    return res.status(400).json({ error: 'Token requis' });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.status(200).json({ valid: true, decoded });
  } catch (err) {
    res.status(401).json({ valid: false, error: 'Token invalide' });
  }
}
