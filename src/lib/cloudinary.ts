export async function uploadImageToCloudinary(
  file: File | Blob,
  folder: string = 'aurelia-cafe/menu'
): Promise<{ url: string; publicId?: string }> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to upload image to Cloudinary');
  }

  const data = await res.json();
  return { url: data.url, publicId: data.publicId };
}

export async function deleteImageFromCloudinary(publicId: string): Promise<boolean> {
  try {
    const res = await fetch('/api/upload', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publicId }),
    });
    return res.ok;
  } catch (e) {
    console.warn('Cloudinary deletion failed:', e);
    return false;
  }
}

export function getOptimizedImageUrl(url: string, width: number = 800): string {
  if (!url) return '';
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);
  }
  if (url.includes('images.unsplash.com')) {
    const cleanUrl = url.split('?')[0];
    return `${cleanUrl}?auto=format&fit=crop&w=${width}&q=80`;
  }
  return url;
}
