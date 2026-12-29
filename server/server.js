require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { configureCloudinary } = require('./config/cloudinary');
const bootstrapData = require('./utils/bootstrapData');

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is required');
    }
    configureCloudinary();
    await connectDB();

    const usingMemory =
      process.env.USE_MEMORY_DB === 'true' ||
      !process.env.MONGODB_URI ||
      process.env.MONGODB_URI === 'memory';

    await bootstrapData({ includeDemo: usingMemory || process.env.SEED_DEMO === 'true' });

    app.listen(PORT, () => {
      console.log(`RECIPEBOX server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

start();
