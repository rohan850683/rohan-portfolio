export const getResumeDownloadUrl = (resumeUrl) => {
  if (!resumeUrl) return "#";

  try {
    const url = new URL(resumeUrl, window.location.origin);
    url.searchParams.set("download", "1");
    return resumeUrl.startsWith("http")
      ? url.toString()
      : `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return `${resumeUrl}${resumeUrl.includes("?") ? "&" : "?"}download=1`;
  }
};
