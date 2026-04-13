let isLoading = false;
let isLoaded = false;
let mapPromise = null;

export const loadGoogleMaps = (apiKey) => {
  if (isLoaded) return Promise.resolve(window.google.maps);
  if (isLoading) return mapPromise;

  isLoading = true;

  mapPromise = new Promise((resolve, reject) => {
    // Check if script already exists to avoid duplicates
    if (document.querySelector('script[src*="maps.googleapis.com/maps/api/js"]')) {
      isLoaded = true;
      isLoading = false;
      resolve(window.google.maps);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    
    script.onload = () => {
      isLoaded = true;
      isLoading = false;
      resolve(window.google.maps);
    };

    script.onerror = (error) => {
      isLoading = false;
      reject(error);
    };

    document.head.appendChild(script);
  });

  return mapPromise;
};
