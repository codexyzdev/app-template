export async function GET() {
  return new Response(JSON.stringify({ status: 'ok', message: 'auth endpoint placeholder' }), {
    headers: { 'content-type': 'application/json' },
  });
}