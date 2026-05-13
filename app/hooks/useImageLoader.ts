import { useState, useEffect, useRef } from "react";

export const useImageLoader = (initialSrc: string) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

useEffect(() => {
    setHasError(false);
    
    if (!initialSrc) {
      setIsLoading(false);
      return;
    }

if (imgRef.current?.complete) {
      setIsLoading(false);
    } else {
      setIsLoading(true);
    }
  }, [initialSrc]);

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

    const fallbackImage = "/dog-paw-svgrepo-com (3).svg";

  const imageClasses = hasError 
    ? "object-contain p-12 bg-zinc-950/70" 
    : "object-cover"

  const isFallback = hasError || !initialSrc;

  return {
    displaySrc: hasError || !initialSrc ? fallbackImage : initialSrc,
    imageClasses,
    handleError,
    hasError,
    handleLoad,
    isLoading,
    imgRef
  };
};