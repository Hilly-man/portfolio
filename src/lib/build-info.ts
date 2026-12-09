/** Year at render/build time — cached so it is safe to prerender. */
export async function getBuildYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}
