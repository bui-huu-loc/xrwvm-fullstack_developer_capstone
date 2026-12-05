/* jshint esversion: 8 */
// Local dev launcher: starts an in-memory MongoDB, then runs app.js against it.
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const mongod = await MongoMemoryServer.create();
  process.env.MONGO_URL = mongod.getUri();
  console.log(`In-memory MongoDB at ${process.env.MONGO_URL}`);
  const stop = async () => { await mongod.stop(); process.exit(0); };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  require('./app');
})();
