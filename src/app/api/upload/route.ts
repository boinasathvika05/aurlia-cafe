import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const folder = (formData.get('folder') as string) || 'aurelia-cafe';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file size (< 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size exceeds 5MB limit' }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/avif',
    ];
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPEG, PNG, WEBP, AVIF, and GIF images are allowed.' },
        { status: 400 }
      );
    }

    const cloudinaryUrlEnv = process.env.CLOUDINARY_URL;
    let cloudName = '';
    let apiKey = '';
    let apiSecret = '';

    if (cloudinaryUrlEnv) {
      const match = cloudinaryUrlEnv.match(/cloudinary:\/\/([^:]+):([^@]+)@(.+)/);
      if (match) {
        apiKey = match[1];
        apiSecret = match[2];
        cloudName = match[3];
      }
    }

    if (cloudName && apiKey && apiSecret) {
      const timestamp = Math.round(Date.now() / 1000).toString();
      const strToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
      const signature = crypto.createHash('sha1').update(strToSign).digest('hex');

      const cForm = new FormData();
      cForm.append('file', file);
      cForm.append('folder', folder);
      cForm.append('api_key', apiKey);
      cForm.append('timestamp', timestamp);
      cForm.append('signature', signature);

      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: 'POST',
          body: cForm,
        }
      );

      if (!cloudRes.ok) {
        return NextResponse.json({ error: 'Cloudinary upload failed' }, { status: 500 });
      }

      const cloudData = await cloudRes.json();
      return NextResponse.json({
        success: true,
        url: cloudData.secure_url,
        publicId: cloudData.public_id,
      });
    }

    // Safe fallback buffer for development setup
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const mimeType = file.type || 'image/jpeg';
    const base64Data = `data:${mimeType};base64,${buffer.toString('base64')}`;

    return NextResponse.json({ success: true, url: base64Data });
  } catch (e: any) {
    return NextResponse.json({ error: 'Server upload error' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { publicId } = await req.json();
    if (!publicId) {
      return NextResponse.json({ error: 'publicId required' }, { status: 400 });
    }

    const cloudinaryUrlEnv = process.env.CLOUDINARY_URL;
    let cloudName = '';
    let apiKey = '';
    let apiSecret = '';

    if (cloudinaryUrlEnv) {
      const match = cloudinaryUrlEnv.match(/cloudinary:\/\/([^:]+):([^@]+)@(.+)/);
      if (match) {
        apiKey = match[1];
        apiSecret = match[2];
        cloudName = match[3];
      }
    }

    if (cloudName && apiKey && apiSecret) {
      const timestamp = Math.round(Date.now() / 1000).toString();
      const strToSign = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
      const signature = crypto.createHash('sha1').update(strToSign).digest('hex');

      const cForm = new FormData();
      cForm.append('public_id', publicId);
      cForm.append('api_key', apiKey);
      cForm.append('timestamp', timestamp);
      cForm.append('signature', signature);

      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
        {
          method: 'POST',
          body: cForm,
        }
      );

      const cloudData = await cloudRes.json();
      return NextResponse.json({ success: true, result: cloudData.result });
    }

    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: 'Server deletion error' }, { status: 500 });
  }
}
