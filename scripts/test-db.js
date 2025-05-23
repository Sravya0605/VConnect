// Test database connection
import { pool } from '../server/db.js';

async function testConnection() {
  try {
    console.log('Testing database connection...');
    
    // Test query
    const result = await pool.query('SELECT NOW()');
    console.log('Database connection successful!');
    console.log('Current database time:', result.rows[0].now);
    
    // Test if tables exist
    const tablesResult = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    
    console.log('\nDatabase tables found:');
    if (tablesResult.rows.length === 0) {
      console.log('No tables found! Make sure to run: npx drizzle-kit push');
    } else {
      tablesResult.rows.forEach(row => {
        console.log(`- ${row.table_name}`);
      });
    }
  } catch (error) {
    console.error('Database connection error:');
    console.error(error);
    
    console.log('\nTroubleshooting tips:');
    console.log('1. Make sure PostgreSQL is running');
    console.log('2. Check your .env file has correct credentials');
    console.log('3. Verify the vconnect database exists');
    console.log('4. Make sure you can connect with: psql -U postgres -d vconnect');
  } finally {
    // Close pool
    await pool.end();
    process.exit(0);
  }
}

testConnection();