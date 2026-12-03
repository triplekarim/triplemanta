// Opens Polar's embedded checkout over the page for any link with `data-polar-checkout`.
// One delegated listener, so it keeps working across client-side navigation. Without JS
// (or if the embed fails to load) the link simply opens the Polar checkout page.
let loading = false;

document.addEventListener("click", async (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest("a[data-polar-checkout]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  if (loading) return;
  loading = true;
  try {
    const { PolarEmbedCheckout } = await import("@polar-sh/checkout/embed");
    await PolarEmbedCheckout.create(link.href, { theme: "dark" });
  } catch (err) {
    console.error("[checkout] embed failed, falling back to the checkout page", err);
    window.location.href = link.href;
  } finally {
    loading = false;
  }
});
