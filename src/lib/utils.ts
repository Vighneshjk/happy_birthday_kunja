export const getAssetPath = (path: string) => {
    if (path.startsWith('http')) return path;
    
    // In Vite, BASE_URL is handled by the build tool usually,
    // but if we want to manually prefix:
    const base = import.meta.env.BASE_URL;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    
    // Remove double slashes if base ends with / and cleanPath starts with /
    const result = `${base}${cleanPath}`.replace(/\/+/g, '/');
    return result;
};
