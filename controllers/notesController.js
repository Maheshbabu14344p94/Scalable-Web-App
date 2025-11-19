const Note = require('../models/Note');

exports.createNote = async (req, res) => {
  const { title, body, tags, isPinned } = req.body;
  try {
    const note = new Note({
      user: req.user._id,
      title,
      body,
      tags: tags || [],
      isPinned: !!isPinned
    });
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating note' });
  }
};

exports.getNotes = async (req, res) => {
  const { q, tag, pinned, limit = 20, page = 1 } = req.query;
  const query = { user: req.user._id };
  if (q) {
    query.$or = [
      { title: { $regex: q, $options: 'i' } },
      { body: { $regex: q, $options: 'i' } }
    ];
  }
  if (tag) query.tags = tag;
  if (pinned !== undefined) query.isPinned = pinned === 'true';

  try {
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const notes = await Note.find(query).sort({ isPinned: -1, updatedAt: -1 }).skip(skip).limit(parseInt(limit));
    const count = await Note.countDocuments(query);
    res.json({ notes, total: count, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching notes' });
  }
};

exports.getNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching note' });
  }
};

exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: 'Note not found' });

    ['title', 'body', 'tags', 'isPinned'].forEach(field => {
      if (req.body[field] !== undefined) note[field] = req.body[field];
    });

    await note.save();
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating note' });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Note deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting note' });
  }
};
