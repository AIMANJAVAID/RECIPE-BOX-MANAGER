const mongoose = require('mongoose');

let memoryServer;

const connectDB = async () => {
  let uri = process.env.MONGODB_URI;

  if (!uri || uri === 'memory' || process.env.USE_MEMORY_DB === 'true') {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri('recipebox');
    console.log('Using in-memory MongoDB (dev fallback)');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected');
};

const stopMemoryDB = async () => {
  if (memoryServer) {
    await mongoose.disconnect();
    await memoryServer.stop();
  }
};

module.exports = connectDB;
module.exports.stopMemoryDB = stopMemoryDB;
