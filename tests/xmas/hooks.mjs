// Test-only resolve hook: stubs Next's "server-only" and adds the .ts extension to relative imports.
export async function resolve(specifier, context, next) {
  if (specifier === "server-only") return { url: new URL("./server-only-stub.mjs", import.meta.url).href, shortCircuit: true };
  if (/^\.\.?\//.test(specifier) && !/\.[cm]?[jt]s$/.test(specifier)) return next(`${specifier}.ts`, context);
  return next(specifier, context);
}
