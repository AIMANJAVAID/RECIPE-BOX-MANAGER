require('dotenv').config();
const connectDB = require('../config/db');
const bootstrapData = require('../utils/bootstrapData');

const run = async () => {
  await connectDB();
  await bootstrapData({ includeDemo: false });
  console.log('Categories seeded');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
