// Stap 2 van de GitHub-login voor Decap CMS: GitHub stuurt de gebruiker hier
// terug met een tijdelijke code. Wij wisselen die in voor een access token en
// geven dat terug aan het Decap-CMS-venster dat de popup geopend heeft.
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const returnedState = url.searchParams.get('state');

  const cookieHeader = request.headers.get('Cookie') || '';
  const stateCookie = cookieHeader
    .split(';')
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith('decap_oauth_state='));
  const expectedState = stateCookie ? stateCookie.split('=')[1] : null;

  if (!code || !returnedState || returnedState !== expectedState) {
    return new Response('Ongeldige of verlopen login-poging. Probeer opnieuw in te loggen.', {
      status: 400,
    });
  }

  const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const tokenData = await tokenResponse.json();

  const headers = new Headers({ 'Content-Type': 'text/html' });
  headers.append('Set-Cookie', 'decap_oauth_state=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0');

  if (tokenData.error || !tokenData.access_token) {
    return new Response(
      renderPopupScript('error', tokenData.error_description || 'Authenticatie mislukt.'),
      { headers },
    );
  }

  return new Response(
    renderPopupScript('success', { token: tokenData.access_token, provider: 'github' }),
    { headers },
  );
}

function renderPopupScript(status, payload) {
  const message =
    status === 'success'
      ? `authorization:github:success:${JSON.stringify(payload)}`
      : `authorization:github:error:${payload}`;

  return `<!doctype html>
<html>
  <body>
    <script>
      (function () {
        function receiveMessage(event) {
          window.opener.postMessage(${JSON.stringify(message)}, event.origin);
          window.removeEventListener('message', receiveMessage, false);
        }
        window.addEventListener('message', receiveMessage, false);
        window.opener.postMessage('authorizing:github', '*');
      })();
    </script>
  </body>
</html>`;
}
