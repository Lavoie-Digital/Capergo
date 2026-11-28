import { cacheLife } from "next/cache";

/** Année courante, mise en cache (compatible avec Cache Components). */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
