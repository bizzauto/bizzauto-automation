// Load .env BEFORE any other server module is evaluated.
// ESM evaluates imports in order, so importing this file first guarantees that
// modules reading process.env at module scope (OAuth clients, config objects,
// etc.) see the loaded environment.
import dotenv from 'dotenv';

dotenv.config();
