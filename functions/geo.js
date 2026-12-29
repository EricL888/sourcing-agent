export const onRequestGet = ({ request }) =>
  new Response(request.cf?.country || 'XX', {
    headers: { 'Cache-Control': 'no-store' },
  });
