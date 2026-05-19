export function getBasePath() {
  const pathname = window.location.pathname;
  const markers = ['/pages/', '/cliente/'];
  const marker = markers.find((item) => pathname.includes(item));

  if (marker) {
    return pathname.slice(0, pathname.indexOf(marker) + 1);
  }

  return pathname.slice(0, pathname.lastIndexOf('/') + 1) || '/';
}

export function appPath(path) {
  const cleanPath = path.replace(/^\/+/, '');
  return `${getBasePath()}${cleanPath}`;
}
