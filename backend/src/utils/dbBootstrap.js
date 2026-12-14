const fs = require('fs');
const path = require('path');

/**
 * Ensures PostgreSQL tables and initial seed data exist on startup.
 * Mirrors sequelize-cli's SequelizeMeta tracking so manual `npm run migrate`
 * and automatic startup remain compatible.
 */
async function ensureDatabaseReady(sequelize, Sequelize) {
  const queryInterface = sequelize.getQueryInterface();

  await sequelize.query(
    'CREATE TABLE IF NOT EXISTS "SequelizeMeta" ("name" VARCHAR(255) NOT NULL PRIMARY KEY);'
  );

  const [appliedRows] = await sequelize.query('SELECT "name" FROM "SequelizeMeta";');
  const applied = new Set(appliedRows.map((row) => row.name));

  const [[usersTable]] = await sequelize.query(
    "SELECT to_regclass('public.users') AS table_name;"
  );
  const usersExists = Boolean(usersTable && usersTable.table_name);

  const migrationsDir = path.resolve(__dirname, '..', 'migrations');
  if (fs.existsSync(migrationsDir)) {
    const migrationFiles = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.js'))
      .sort();

    for (const file of migrationFiles) {
      if (applied.has(file)) continue;

      // If tables were created outside SequelizeMeta (e.g. via sync/SQL), don't re-create base tables
      if (applied.size === 0 && usersExists && file.includes('create-all-tables')) {
        await sequelize.query('INSERT INTO "SequelizeMeta" ("name") VALUES (:name) ON CONFLICT DO NOTHING;', {
          replacements: { name: file },
        });
        applied.add(file);
        continue;
      }

      console.log(`[dbBootstrap] Running migration: ${file}`);
      const migration = require(path.join(migrationsDir, file));
      await migration.up(queryInterface, Sequelize);
      await sequelize.query('INSERT INTO "SequelizeMeta" ("name") VALUES (:name) ON CONFLICT DO NOTHING;', {
        replacements: { name: file },
      });
      applied.add(file);
    }
  }

  // Run idempotent seeders if roles table is empty
  const [roles] = await sequelize.query('SELECT id FROM roles LIMIT 1;');
  if (roles.length === 0) {
    const seedersDir = path.resolve(__dirname, '..', 'seeders');
    if (fs.existsSync(seedersDir)) {
      const seederFiles = fs
        .readdirSync(seedersDir)
        .filter((f) => f.endsWith('.js'))
        .sort();

      for (const file of seederFiles) {
        console.log(`[dbBootstrap] Running seeder: ${file}`);
        const seeder = require(path.join(seedersDir, file));
        await seeder.up(queryInterface, Sequelize);
      }
    }
  }
}

module.exports = { ensureDatabaseReady };
