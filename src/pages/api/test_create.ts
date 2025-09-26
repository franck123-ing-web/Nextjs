// pages/api/test-create.ts
import {createUser} from '../../utils/userStore'


export default async function handler(req, res) {
  const user = await createUser('test@example.com', 'securepass', 'Juan');
  res.status(200).json(user);
}