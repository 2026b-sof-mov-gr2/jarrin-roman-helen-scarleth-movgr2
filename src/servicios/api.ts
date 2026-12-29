const URL_BASE = 'https://jsonplaceholder.typicode.com';
const TIEMPO_LIMITE_MS = 10000;

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface RespuestaHttp<T> {
  ok: boolean;
  status: number;
  datos: T | null;
}

/* fetch con tiempo límite: si el servidor no responde en 10 s, se cancela */
async function fetchConLimite(url: string, opciones: RequestInit = {}) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), TIEMPO_LIMITE_MS);
  try {
    return await fetch(url, { ...opciones, signal: controlador.signal });
  } finally {
    clearTimeout(temporizador);
  }
}

/* GET /posts/{id} */
export async function obtenerPost(id: number): Promise<RespuestaHttp<Post>> {
  const respuesta = await fetchConLimite(`${URL_BASE}/posts/${id}`);
  const datos = respuesta.ok ? ((await respuesta.json()) as Post) : null;
  return { ok: respuesta.ok, status: respuesta.status, datos };
}

/* PUT /posts/{id} */
export async function actualizarPost(post: Post): Promise<RespuestaHttp<Post>> {
  const respuesta = await fetchConLimite(`${URL_BASE}/posts/${post.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify(post),
  });
  const datos = respuesta.ok ? ((await respuesta.json()) as Post) : null;
  return { ok: respuesta.ok, status: respuesta.status, datos };
}
