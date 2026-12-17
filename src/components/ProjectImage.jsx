import { useState } from "react";

/** Keep a stable image area and a useful label if an asset cannot be loaded. */
export default function ProjectImage({ src, srcSet, sizes, alt, width, height, className = "", loading = "lazy", fetchPriority }) {
  const [failedSource, setFailedSource] = useState(null);

  if (!src || failedSource === src) {
    return <div role="img" aria-label={`${alt} — preview unavailable`} style={{ aspectRatio: `${width} / ${height}` }} className={`image-fallback ${className}`}><span>Preview unavailable</span></div>;
  }

  return <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} width={width} height={height} loading={loading} fetchPriority={fetchPriority} decoding="async" onError={() => setFailedSource(src)} className={className} />;
}
