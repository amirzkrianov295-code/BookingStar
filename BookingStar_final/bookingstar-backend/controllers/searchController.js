const Movie      = require('../models/Movie');
const Hotel      = require('../models/Hotel');
const Restaurant = require('../models/Restaurant');
const Event      = require('../models/Event');

// GET /api/search?q=...
const search = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Query must be at least 2 characters' });
    }

    const regex = new RegExp(q.trim(), 'i');

    const [movies, hotels, restaurants, events] = await Promise.all([
      Movie.find({
        $or: [{ title: regex }, { genre: regex }, { description: regex }],
      }).select('title genre rating poster price').limit(5),

      Hotel.find({
        $or: [{ name: regex }, { tagline: regex }, { description: regex }],
      }).select('name stars rating tagline images').limit(5),

      Restaurant.find({
        $or: [{ name: regex }, { cuisine: regex }, { description: regex }],
      }).select('name cuisine rating tagline image').limit(5),

      Event.find({
        $or: [{ title: regex }, { subtitle: regex }, { venue: regex }, { description: regex }],
      }).select('title subtitle category date venue price image').limit(5),
    ]);

    const results = [
      ...movies.map((m) => ({
        type:  'movie',
        icon:  '🎬',
        label: m.title,
        sub:   m.genre,
        link:  `/movies/${m._id}`,
        data:  m,
      })),
      ...hotels.map((h) => ({
        type:  'hotel',
        icon:  '🏨',
        label: h.name,
        sub:   h.tagline,
        link:  `/hotels/${h._id}`,
        data:  h,
      })),
      ...restaurants.map((r) => ({
        type:  'restaurant',
        icon:  '🍽',
        label: r.name,
        sub:   r.cuisine,
        link:  `/restaurants/${r._id}`,
        data:  r,
      })),
      ...events.map((e) => ({
        type:  'event',
        icon:  e.category === 'sports' ? '⚽' : '🎵',
        label: e.title,
        sub:   `${e.subtitle} · ${e.venue}`,
        link:  `/events/${e._id}`,
        data:  e,
      })),
    ];

    res.json({
      success: true,
      query:   q,
      total:   results.length,
      results,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { search };
