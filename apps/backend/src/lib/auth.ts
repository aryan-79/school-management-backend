import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { openAPI, twoFactor } from 'better-auth/plugins';
import { admin as adminPlugin } from 'better-auth/plugins/admin';
import { ac, admin, student, teacher } from '@/lib/db/permissions';
import { env } from '@/lib/utils/env';
import db from './db';
import { sendEmail } from './utils/email';

export const auth = betterAuth({
  advanced: {
    cookies: {
      sessionToken: {
        attributes: {
          sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
          secure: env.NODE_ENV === 'production',
          partitioned: env.NODE_ENV === 'production',
        },
      },
    },
  },
  database: drizzleAdapter(db, {
    provider: 'pg',
    usePlural: true,
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: env.NODE_ENV === 'production',
    sendResetPassword: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: 'Password reset link',
        text: `Click the link to reset your password: ${url}`,
      });
    },
    onPasswordReset: async ({ user }) => {
      console.log(`Password for user ${user.email} has been reset.`);
    },
  },
  plugins: [
    adminPlugin({
      ac,
      roles: {
        admin,
        teacher,
        student,
      },
    }),
    openAPI(),
    twoFactor({
      otpOptions: {
        sendOTP(data) {
          console.log('user: ', data.user);
          console.log('OTP: ', data.otp);
        },
      },
    }),
  ],
});
