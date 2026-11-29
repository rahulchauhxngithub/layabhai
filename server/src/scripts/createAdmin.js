// Makes the first admin. Nobody can become admin from the website.
// Run:  npm run seed:admin -- "Your Name" you@example.com YourPassword123
import { connectDB, disconnectDB } from '../config/db.js';
import { User } from '../models/User.js';

const [name, email, password] = process.argv.slice(2);

if (!name || !email || !password) {
  console.log('Use: npm run seed:admin -- "Your Name" you@example.com YourPassword123');
  process.exit(1);
}

if (password.length < 8) {
  console.log('Password must be at least 8 characters.');
  process.exit(1);
}

await connectDB();

const existing = await User.findOne({ email: email.toLowerCase() });

if (existing) {
  existing.role = 'admin';
  await existing.save();
  console.log(`Existing user ${existing.email} is now an admin.`);
} else {
  const admin = await User.create({ name, email, password, role: 'admin' });
  console.log(`Admin created: ${admin.email}`);
}

await disconnectDB();