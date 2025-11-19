exports.getProfile = async (req, res) => {
  // req.user is set in authMiddleware
  res.json(req.user);
};

exports.updateProfile = async (req, res) => {
  const { name } = req.body;
  try {
    if (name) req.user.name = name;
    await req.user.save();
    res.json({ user: req.user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating profile' });
  }
};
