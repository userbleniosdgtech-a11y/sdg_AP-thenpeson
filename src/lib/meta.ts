const META_API_URL = 'https://graph.facebook.com/v19.0';

export async function getInstagramProfile(accessToken: string, instagramId: string) {
  const response = await fetch(`${META_API_URL}/${instagramId}?fields=username,name,profile_picture_url,followers_count&access_token=${accessToken}`);
  return response.json();
}

export async function getRecentMessages(accessToken: string, instagramId: string) {
  const response = await fetch(`${META_API_URL}/${instagramId}/conversations?fields=messages{message,from,created_time},participants&access_token=${accessToken}`);
  return response.json();
}

export async function getFollowers(accessToken: string, instagramId: string) {
  // Nota: A API do Instagram tem restrições para listar todos os seguidores por segurança.
  // Geralmente usamos Webhooks para capturar novos seguidores em tempo real.
  const response = await fetch(`${META_API_URL}/${instagramId}/followers?access_token=${accessToken}`);
  return response.json();
}
