export async function sendEmail({ to, subject: _sub, text }: { to: string; subject: string; text: string }) {
  //TODO: implment send email feature
  console.log(`Password reset link sent to ${to}.\n ${text}`);
}
