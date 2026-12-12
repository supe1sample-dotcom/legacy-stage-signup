if (
  location.protocol === "http:" &&
  !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)
) {
  location.replace(location.href.replace(/^http:/, "https:"));
}
try {
  if (sessionStorage.getItem("legacy-intro")) {
    document.documentElement.setAttribute("data-intro-seen", "");
  } else {
    sessionStorage.setItem("legacy-intro", "1");
  }
} catch { /* Storage can be disabled in private browsing. */ }

