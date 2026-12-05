const express = require('express');
const mongoose = require('mongoose');
const Spot = require('../models/spot');

const router = express.Router();

async function renderHome(req, res, next) {
  try {
    const spots = await Spot.find({ expiresAt: { $gt: new Date() } })
      .sort({ createdAt: -1 })
      .lean();

    const Spotlist = spots.map((spot) => ({
      ...spot,
      expiresAt: spot.expiresAt.getTime()
    }));

    return res.render('index', { title: 'Home', Spotlist });
  } catch (error) {
    return next(error);
  }
}

function requireLogin(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  if (req.method === 'GET') {
    return res.redirect('/users/login');
  }

  return res.status(401).send('Log in to manage study spots.');
}

function requireSpotId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(404).send('Study spot not found.');
  }

  return next();
}

function activeSpotFilter(id) {
  return { _id: id, expiresAt: { $gt: new Date() } };
}

function spotFields(body = {}) {
  return {
    location: typeof body.location === 'string' ? body.location.trim() : '',
    noiseLevel: typeof body.noiseLevel === 'string' ? body.noiseLevel : '',
    crowdLevel: typeof body.crowdLevel === 'string' ? body.crowdLevel : '',
    powerOutlets: typeof body.powerOutlets === 'string' ? body.powerOutlets : ''
  };
}

function handleSpotError(error, res, next) {
  if (error.name === 'ValidationError') {
    return res.status(400).send('Enter a location and select valid report options.');
  }

  return next(error);
}

router.get(['/', '/home', '/aboutus', '/products', '/services', '/contactus'], renderHome);

router.get('/spots/add', (req, res) => {
  res.render('new-spot', { title: 'Report a Study Spot' });
});

router.post('/spots', async (req, res, next) => {
  try {
    await Spot.create(spotFields(req.body));
    return res.redirect(303, '/home');
  } catch (error) {
    return handleSpotError(error, res, next);
  }
});

router.get('/spots/:id/edit', requireLogin, requireSpotId, async (req, res, next) => {
  try {
    const spot = await Spot.findOne(activeSpotFilter(req.params.id)).lean();

    if (!spot) {
      return res.status(404).send('Study spot not found or expired.');
    }

    return res.render('edit-spot', { title: 'Edit Study Spot', spot });
  } catch (error) {
    return next(error);
  }
});

router.post('/spots/:id/edit', requireLogin, requireSpotId, async (req, res, next) => {
  try {
    const spot = await Spot.findOneAndUpdate(
      activeSpotFilter(req.params.id),
      { $set: spotFields(req.body) },
      { runValidators: true }
    );

    if (!spot) {
      return res.status(404).send('Study spot not found or expired.');
    }

    return res.redirect(303, '/home');
  } catch (error) {
    return handleSpotError(error, res, next);
  }
});

router.post('/spots/:id/delete', requireLogin, requireSpotId, async (req, res, next) => {
  try {
    const spot = await Spot.findOneAndDelete(activeSpotFilter(req.params.id));

    if (!spot) {
      return res.status(404).send('Study spot not found or expired.');
    }

    return res.redirect(303, '/home');
  } catch (error) {
    return next(error);
  }
});

module.exports = router;