import type { NextApiRequest, NextApiResponse } from 'next';
//import { users } from '../auth/signup';
import {verifyToken} from '../../../utils/tokenStore';

import {createUser, findUserByEmail} from '../../../utils/userStore'

import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }
  const authHeader = req.headers.authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token manquant ou mal formé' });
  }
  const token = authHeader.split(' ')[1];
  if (!token || token.length < 10) {
    return res.status(401).json({ error: 'Token invalide' });
  }
  try {
    //const decoded = jwt.verify(token, JWT_SECRET);
    const decoded = verifyToken(token);
    if (!decoded){
      return res.status(401).json({error: 'Token invalide ou expire'})
    }
    const email = typeof decoded === 'string' ? decoded : (decoded as { email: string }).email;
    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    res.status(200).json({ email: user.email });
  } catch (err) {
    res.status(401).json({ error: 'Token invalide' });
  }
}
