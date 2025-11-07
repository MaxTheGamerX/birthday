import { VercelRequest, VercelResponse } from '@vercel/node';
import ytdl from 'ytdl-core';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const { url } = req.query;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'URL is required' });
    }

    if (!ytdl.validateURL(url)) {
      return res.status(400).json({ error: 'Invalid YouTube URL' });
    }

    const info = await ytdl.getInfo(url);
    const format = ytdl.chooseFormat(info.formats, { quality: 'highestaudio' });

    return res.status(200).json({ 
      audioUrl: format.url,
      title: info.videoDetails.title
    });
  } catch (error) {
    console.error('Error processing YouTube URL:', error);
    return res.status(500).json({ error: 'Failed to process YouTube URL' });
  }
}