// Builds the contact links in the browser, so the address is never written whole in the HTML
// for spam bots to collect. Without JavaScript the page still shows "name (at) domain".
document.querySelectorAll('a[data-u][data-d]').forEach((a) => {
  const address = `${a.dataset.u}@${a.dataset.d}`;
  a.href = `mailto:${address}`;
  a.textContent = address;
});
