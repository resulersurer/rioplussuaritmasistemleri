import { secretsMatch } from '../../../../lib/auth';
import { createReminders } from '../../../../lib/db';

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get('authorization') ?? '';
  if (!secret || !secretsMatch(authorization, `Bearer ${secret}`)) {
    return new Response(null, { status: 401 });
  }
  return Response.json({ created: await createReminders() });
}
