import './config/env';
import http from 'http';
import app from './app';
import { connectDB } from './config/database';
// import { createConnection } from './helpers/socket';
// import { createDefaultSuperAdmin } from './helpers/user';
import './dataImports';

const PORT = process.env.PORT || 3001;
const server = http.createServer(app);

const startServer = async(): Promise<void> => {
  try {
    await connectDB();
    // createConnection(server);
    server.listen(PORT, () => {
      console.log('NEO App Node API server running on PORT: %s in ENV: %s', PORT, app.get('env'));
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
