require("dotenv").config();
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

const Movie = require("./models/Movie");
const Hotel = require("./models/Hotel");
const Restaurant = require("./models/Restaurant");
const Event = require("./models/Event");
const User = require("./models/User");

const FRESH = process.argv.includes("--fresh");

const readJSON = (filename) => {
  const filePath = path.join(__dirname, "data", filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
};

const log = (emoji, msg) => console.log(`${emoji}  ${msg}`);

async function seed() {
  try {
    log("🔌", "Connecting to MongoDB Atlas…");
    await mongoose.connect(process.env.MONGO_URI);
    log("✅", "Connected — BookingStar DB");

    if (FRESH) {
      log("🗑 ", "Dropping existing data (--fresh flag)…");
      await Promise.all([
        Movie.deleteMany({}),
        Hotel.deleteMany({}),
        Restaurant.deleteMany({}),
        Event.deleteMany({}),
        User.deleteMany({}),
      ]);
      log("✅", "All collections cleared");
    }

    // ── Movies ────────────────────────────────────────────────────────────────
    const existingMovies = await Movie.countDocuments();
    if (existingMovies === 0) {
      const moviesData = readJSON("movies.json");
      const movies = await Movie.insertMany(moviesData);
      log("🎬", `Seeded ${movies.length} movies`);
    } else {
      log(
        "⏭ ",
        `Movies already seeded (${existingMovies} records) — skipping`,
      );
    }

    // ── Hotels ────────────────────────────────────────────────────────────────
    const existingHotels = await Hotel.countDocuments();
    if (existingHotels === 0) {
      const hotelsData = readJSON("hotels.json");
      const hotels = await Hotel.insertMany(hotelsData);
      log("🏨", `Seeded ${hotels.length} hotels`);
    } else {
      log(
        "⏭ ",
        `Hotels already seeded (${existingHotels} records) — skipping`,
      );
    }

    // ── Restaurants ───────────────────────────────────────────────────────────
    const existingRests = await Restaurant.countDocuments();
    if (existingRests === 0) {
      const restsData = readJSON("restaurants.json");
      const rests = await Restaurant.insertMany(restsData);
      log("🍽 ", `Seeded ${rests.length} restaurants`);
    } else {
      log(
        "⏭ ",
        `Restaurants already seeded (${existingRests} records) — skipping`,
      );
    }

    // ── Events ────────────────────────────────────────────────────────────────
    const existingEvents = await Event.countDocuments();
    if (existingEvents === 0) {
      const eventsData = readJSON("events.json");
      const events = await Event.insertMany(eventsData);
      log("🎵", `Seeded ${events.length} events`);
    } else {
      log(
        "⏭ ",
        `Events already seeded (${existingEvents} records) — skipping`,
      );
    }

    // ── Demo User (Aldiyar) ───────────────────────────────────────────────────
    const existingUser = await User.findOne({ username: "Aldiyar" });
    if (!existingUser) {
      await User.create({
        username: "Aldiyar",
        email: "aldiyar@bookingstar.kz",
        password: "aldiyar123",
        balance: 100000,
        avatar: "👨‍💻",
      });
      log(
        "👤",
        "Demo user created → username: Aldiyar | password: aldiyar123 | balance: 100,000 ₸",
      );
    } else {
      log("⏭ ", "Demo user already exists — skipping");
    }

    // ── Summary ───────────────────────────────────────────────────────────────
    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("  BookingStar DB — Seed Complete ✅");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    const [m, h, r, e, u] = await Promise.all([
      Movie.countDocuments(),
      Hotel.countDocuments(),
      Restaurant.countDocuments(),
      Event.countDocuments(),
      User.countDocuments(),
    ]);
    console.log(`  🎬 Movies:      ${m}`);
    console.log(`  🏨 Hotels:      ${h}`);
    console.log(`  🍽  Restaurants: ${r}`);
    console.log(`  🎵 Events:      ${e}`);
    console.log(`  👤 Users:       ${u}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err.message);
    process.exit(1);
  }
}

seed();
