/** This branch presents the January launch page in production. Local dev can opt in for visual review. */
export function showPrelaunch(request: Request, appEnv: string) {
  const url = new URL(request.url);
  return appEnv === 'production' || (appEnv === 'local' && url.searchParams.get('preview') === 'prelaunch');
}
