import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? "noreply@conucleus.com";

export async function sendJoinCodeEmail({
  to,
  parentName,
  joinCode,
}: {
  to: string;
  parentName: string;
  joinCode: string;
}) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: `CoNucleus join code for ${parentName}`,
    html: `
      <p>Hi,</p>
      <p>Here is the join code to link ${parentName}'s CoNucleus account:</p>
      <h2 style="letter-spacing: 0.2em;">${joinCode}</h2>
      <p>Share this code with ${parentName} so they can enter it in the CoNucleus app.</p>
    `,
  });
}
