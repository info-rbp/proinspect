/** Retain the coming-soon page for local preview only after public launch. */
export function showPrelaunch(request: Request, appEnv: string) {
  return appEnv === 'local' && new URL(request.url).searchParams.get('preview') === 'prelaunch';
}
