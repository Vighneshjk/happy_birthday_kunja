"use client";

const basePath = process.env.NODE_ENV === 'production' ? '/for_my_kunja' : '';

export const getAssetPath = (path: string) => {
    if (path.startsWith('http')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${basePath}${cleanPath}`;
};
