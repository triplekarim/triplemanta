// Opens Polar's embedded checkout over the page for any link with `data-polar-checkout`.
// One delegated listener, so it keeps working across client-side navigation. Without JS, or if
// the embed fails, the link simply opens the Polar checkout page instead.
//
// Polar only allows embedding on hosts allowlisted under Settings → Embedding in the Polar
// dashboard. On any other host the browser blocks the iframe without telling us, so a checkout
// that hasn't loaded after LOAD_TIMEOUT is treated as failed.
const LOAD_TIMEOUT = 10_000;
let loading = false;

/** Take down whatever the embed put on the page before it finished loading. */
function removeEmbed(href) {
  for (const iframe of document.querySelectorAll("iframe")) {
    if (iframe.src.startsWith(href)) iframe.remove();
  }
  document.querySelector(".polar-loader-spinner")?.parentElement?.remove();
  document.body.classList.remove("polar-no-scroll");
}

document.addEventListener("click", async (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest("a[data-polar-checkout]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  if (loading) return;
  loading = true;
  let timer;
  try {
    const { PolarEmbedCheckout } = await import("@polar-sh/checkout/embed");
    await Promise.race([
      PolarEmbedCheckout.create(link.href, { theme: "dark" }),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("checkout didn't load in time")), LOAD_TIMEOUT);
      }),
    ]);
  } catch (err) {
    console.error("[checkout] embed failed, falling back to the checkout page", err);
    removeEmbed(link.href);
    window.location.href = link.href;
  } finally {
    clearTimeout(timer);
    loading = false;
  }
});
