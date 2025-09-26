//utils/tokenStore.ts
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key'
export function generateToken(payload: object): string {
    return jwt.sign(payload, JWT_SECRET, {expiresIn: '1h' });
}

export function verifyToken(token: string): {email: string; id: string} | null{
    try
    {
        const decoded = jwt.verify(token, JWT_SECRET);
        return typeof decoded === 'string' ? null : decoded as  {email: string; id: string};
    }catch {
        return null;
    }
}