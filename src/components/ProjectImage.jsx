import { useState } from "react";

/** Only show a skeleton while an actual image request is outstanding. */
export default function ProjectImage({ src, srcSet, sizes, alt, width, height, className = "", loading = "lazy", fetchPriority, reveal = false }) {
  const [failedSource, setFailedSource] = useState(null);
  const [loadedSource, setLoadedSource] = useState(null);
  const failed = !src || failedSource === src;
  const loaded = loadedSource === src;

  return <div className={`image-frame ${className}`} style={{ "--image-ratio": `${width} / ${height}` }} data-loaded={loaded || failed} aria-busy={!loaded && !failed}>
    {failed ? <div role="img" aria-label={`${alt} — preview unavailable`} className="image-fallback"><span>Preview unavailable</span></div> : <>
      <span className="image-skeleton" aria-hidden="true" />
      <img ref={node => {
        // Cached requests can finish before onLoad is attached. No artificial wait.
        if (node?.complete && node.naturalWidth > 0 && loadedSource !== src) setLoadedSource(src);
      }} src={src} srcSet={srcSet} sizes={sizes} alt={alt} width={width} height={height} loading={loading} fetchPriority={fetchPriority} decoding="async" onLoad={() => setLoadedSource(src)} onError={() => setFailedSource(src)} />
      {reveal && <span className="image-curtain" aria-hidden="true" />}
    </>}
  </div>;
}
