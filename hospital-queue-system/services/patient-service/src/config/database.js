const { PrismaClient } = require('@prisma/client');
const logger = require('../utils/logger');

/**
 * Prisma Client with explicit datasourceUrl (Prisma 7.x)
 */

let prisma;

const datasourceUrl = process.env.DATABASE_URL;

if (!datasourceUrl) {
  logger.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient({
    datasourceUrl,
    log: ['error', 'warn'],
  });
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClient({
      datasourceUrl,
      log: ['query', 'info', 'warn', 'error'],
    });
  }
  prisma = global.prisma;
}

// Connection test
prisma.$connect()
  .then(() => {
    logger.info('Database connected successfully');
  })
  .catch((error) => {
    logger.error('Database connection failed', error);
    process.exit(1);
  });

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
  logger.info('Database connection closed');
});

module.exports = prisma;