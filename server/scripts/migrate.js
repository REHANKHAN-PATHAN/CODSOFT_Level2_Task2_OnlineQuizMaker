const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const LOCAL_URI = 'mongodb://localhost:27017/online-quiz-maker';
const ATLAS_URI = process.env.MONGODB_URI;

let localConn, atlasConn;

async function migrate() {
  if (!ATLAS_URI) {
    console.error('ERROR: MONGODB_URI not found in .env file');
    process.exit(1);
  }

  try {
    localConn = await mongoose.createConnection(LOCAL_URI).asPromise();
    console.log('Connected to local MongoDB');
  } catch {
    console.error('ERROR: Local MongoDB is not running. Data cannot be recovered.');
    console.error('Start local MongoDB (mongod) and re-run this script.');
    process.exit(1);
  }

  try {
    atlasConn = await mongoose.createConnection(ATLAS_URI).asPromise();
    console.log('Connected to MongoDB Atlas');
  } catch (err) {
    console.error('ERROR: Could not connect to MongoDB Atlas:', err.message);
    process.exit(1);
  }

  const collections = ['users', 'quizzes', 'results'];
  let totalMigrated = 0;

  for (const name of collections) {
    const localDocs = await localConn.db.collection(name).find({}).toArray();
    console.log(`\n${name}: ${localDocs.length} docs in local`);

    if (localDocs.length === 0) continue;

    const existingIds = new Set();
    const atlasDocs = await atlasConn.db.collection(name).find({}).toArray();

    for (const d of atlasDocs) {
      existingIds.add(d._id.toString());
    }

    const toInsert = localDocs.filter(d => !existingIds.has(d._id.toString()));
    console.log(`${name}: ${toInsert.length} new docs to migrate (${localDocs.length - toInsert.length} already exist in Atlas)`);

    if (toInsert.length === 0) continue;

    try {
      const result = await atlasConn.db.collection(name).insertMany(toInsert, { ordered: false });
      console.log(`${name}: Migrated ${Object.keys(result.insertedIds).length} docs`);
      totalMigrated += Object.keys(result.insertedIds).length;
    } catch (err) {
      const inserted = Object.keys(err.insertedIds || {}).length;
      totalMigrated += inserted;
      console.log(`${name}: Migrated ${inserted} docs (${err.writeErrors?.length || 0} skipped as duplicates)`);
    }
  }

  console.log(`\n=== Migration Complete: ${totalMigrated} total docs migrated to Atlas ===`);

  await localConn.close();
  await atlasConn.close();
  process.exit(0);
}

migrate();
