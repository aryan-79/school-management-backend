import { randomBytes } from 'node:crypto';

export async function generateRandomPassword() {
  const buffer = await new Promise<Buffer>((resolve, reject) => {
    randomBytes(8, (err, buf) => {
      if (err) reject(err);
      resolve(buf);
    });
  });

  return buffer.toString('base64');
}
