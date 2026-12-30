import { MongoClient } from 'mongodb';

// In-memory letter store for local development and environments without MongoDB.
export function memoryStore() {
  const map = new Map();
  return {
    create: async (doc) => { map.set(doc._id, doc); },
    get: async (id) => map.get(id) || null,
    update: async (id, patch) => {
      const existing = map.get(id);
      if (existing) map.set(id, { ...existing, ...patch });
    },
    remove: async (id) => { map.delete(id); },
    close: async () => {},
  };
}

export function mongoStore(uri) {
  let client;
  let collection;
  let connecting;

  const connect = async () => {
    if (!collection) {
      connecting ||= (async () => {
        const mongo = new MongoClient(uri);
        await mongo.connect();
        client = mongo;
        collection = mongo.db().collection('letters');
      })();
      await connecting;
    }
    return collection;
  };

  return {
    create: async (doc) => {
      await (await connect()).insertOne(doc);
    },
    get: async (id) => {
      return await (await connect()).findOne({ _id: id });
    },
    update: async (id, patch) => {
      await (await connect()).updateOne({ _id: id }, { $set: patch });
    },
    remove: async (id) => {
      await (await connect()).deleteOne({ _id: id });
    },
    close: async () => {
      if (client) await client.close();
      client = undefined;
      collection = undefined;
      connecting = undefined;
    },
  };
}
