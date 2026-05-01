import { Router } from 'express';
import { nanoid } from 'nanoid';
import QRCode from 'qrcode';
import db from '../db.js';

const router = Router();

/**
 * POST /api/letters
 * Create a new love letter
 */
router.post('/', async (req, res) => {
  try {
    const { content, recipient_name, scheduled_date } = req.body;

    // Validate required fields
    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Letter content is required'
      });
    }

    if (content.length > 10000) {
      return res.status(400).json({
        success: false,
        error: 'Letter content exceeds maximum length of 10,000 characters'
      });
    }

    // Generate unique ID using nanoid (8-12 chars)
    const id = nanoid(10);

    // Determine if letter should be locked based on scheduled date
    const now = new Date();
    const scheduledDate = scheduled_date ? new Date(scheduled_date) : null;
    const isLocked = scheduledDate && scheduledDate > now ? 1 : 0;

    // Insert into database
    const stmt = db.prepare(`
      INSERT INTO letters (id, content, recipient_name, scheduled_date, created_at, is_locked)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const createdAt = now.toISOString();

    stmt.run(
      id,
      content.trim(),
      recipient_name?.trim() || null,
      scheduledDate?.toISOString() || null,
      createdAt,
      isLocked
    );

    // Generate QR code data URL for sharing
    const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3001}`;
    const shareUrl = `${baseUrl}/letter/${id}`;

    let qrCodeDataUrl = null;
    try {
      qrCodeDataUrl = await QRCode.toDataURL(shareUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#5D4E6D',
          light: '#FFF8F0'
        }
      });
    } catch (qrError) {
      console.error('QR code generation failed:', qrError);
      // Continue without QR code if generation fails
    }

    // Return the created letter with QR code and share URL
    res.status(201).json({
      success: true,
      data: {
        id,
        content: content.trim(),
        recipient_name: recipient_name?.trim() || null,
        scheduled_date: scheduledDate?.toISOString() || null,
        created_at: createdAt,
        is_locked: isLocked,
        qr_code: qrCodeDataUrl,
        share_url: shareUrl
      }
    });
  } catch (error) {
    console.error('Error creating letter:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create letter'
    });
  }
});

/**
 * GET /api/letters/:id
 * Retrieve a love letter by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Letter ID is required'
      });
    }

    const letter = db.prepare('SELECT * FROM letters WHERE id = ?').get(id);

    if (!letter) {
      return res.status(404).json({
        success: false,
        error: 'Letter not found'
      });
    }

    // Check if the letter is locked (scheduled for a future date)
    if (letter.is_locked && letter.scheduled_date) {
      const now = new Date();
      const scheduledDate = new Date(letter.scheduled_date);

      if (now < scheduledDate) {
        // Calculate time remaining
        const timeRemaining = scheduledDate - now;
        const daysRemaining = Math.ceil(timeRemaining / (1000 * 60 * 60 * 24));

        return res.status(404).json({
          success: false,
          error: `This letter is still locked. It will be available in ${daysRemaining} day${daysRemaining !== 1 ? 's' : ''}.`,
          locked: true,
          scheduled_date: letter.scheduled_date
        });
      }
    }

    res.json({
      success: true,
      data: {
        id: letter.id,
        content: letter.content,
        recipient_name: letter.recipient_name,
        scheduled_date: letter.scheduled_date,
        created_at: letter.created_at,
        is_locked: letter.is_locked
      }
    });
  } catch (error) {
    console.error('Error fetching letter:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch letter'
    });
  }
});

export default router;
