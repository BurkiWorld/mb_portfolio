export function publicAssetUrl(url: string): string {
  const baseUrl = import.meta.env.BASE_URL;

  if (
    !url ||
    url.startsWith(baseUrl) ||
    /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)
  ) {
    return url;
  }

  return `${baseUrl}${url.replace(/^(?:\.\.\/|\/)+/, "")}`;
}
