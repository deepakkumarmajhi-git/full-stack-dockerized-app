/**
 * Run: npm run create-admin
 * Follow the prompts in the console to create the first admin.
 * After creation you can remove this script or keep it for future use.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const readline = require('readline');
const bcrypt = require('bcrypt');
const Admin = require('./models/Admin');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
  try {
    if (!process.env.MONGODB_URI) {
      console.error('MONGODB_URI not set in .env');
      process.exit(1);
    }
    await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

    const name = await ask('Admin name: ');
    const email = await ask('Admin email: ');
    const password = await ask('Admin password: ');

    const existing = await Admin.findOne({ email: email.toLowerCase() });
    if (existing) {
      console.log('Admin with this email already exists.');
      process.exit(0);
    }

    const saltRounds = 10;
    const hash = await bcrypt.hash(password, saltRounds);

    const admin = new Admin({ name, email: email.toLowerCase(), passwordHash: hash });
    await admin.save();
    console.log('Admin created:', admin.email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

main();
