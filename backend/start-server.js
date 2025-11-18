const { exec, spawn } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

const PORT = process.env.PORT || 5000;

async function killProcessOnPort(port) {
  try {
    console.log(`🔍 Checking if port ${port} is in use...`);
    
    // For Windows
    if (process.platform === 'win32') {
      try {
        const { stdout } = await execPromise(`netstat -ano | findstr :${port}`);
        
        if (stdout) {
          // Extract PIDs from netstat output
          const lines = stdout.split('\n');
          const pids = new Set();
          
          lines.forEach(line => {
            const match = line.trim().match(/LISTENING\s+(\d+)/);
            if (match) {
              pids.add(match[1]);
            }
          });
          
          if (pids.size > 0) {
            console.log(`⚠️  Port ${port} is in use by process(es): ${Array.from(pids).join(', ')}`);
            
            for (const pid of pids) {
              try {
                await execPromise(`taskkill /F /PID ${pid}`);
                console.log(`✅ Killed process ${pid}`);
              } catch (err) {
                console.log(`⚠️  Could not kill process ${pid} (may require admin rights)`);
              }
            }
            
            // Wait a moment for the port to be released
            await new Promise(resolve => setTimeout(resolve, 1000));
          } else {
            console.log(`✅ Port ${port} is available`);
          }
        } else {
          console.log(`✅ Port ${port} is available`);
        }
      } catch (err) {
        // If netstat finds nothing, port is free
        console.log(`✅ Port ${port} is available`);
      }
    } else {
      // For Unix-like systems (Linux, Mac)
      try {
        const { stdout } = await execPromise(`lsof -ti:${port}`);
        if (stdout.trim()) {
          const pids = stdout.trim().split('\n');
          console.log(`⚠️  Port ${port} is in use by process(es): ${pids.join(', ')}`);
          
          for (const pid of pids) {
            try {
              await execPromise(`kill -9 ${pid}`);
              console.log(`✅ Killed process ${pid}`);
            } catch (err) {
              console.log(`⚠️  Could not kill process ${pid}`);
            }
          }
          await new Promise(resolve => setTimeout(resolve, 1000));
        } else {
          console.log(`✅ Port ${port} is available`);
        }
      } catch (err) {
        console.log(`✅ Port ${port} is available`);
      }
    }
  } catch (error) {
    console.log('⚠️  Could not check port status:', error.message);
  }
}

async function startServer() {
  console.log('🚀 Starting Hotel Management Backend Server...\n');
  
  // Kill any process using the port
  await killProcessOnPort(PORT);
  
  console.log(`\n🌟 Starting server on port ${PORT}...\n`);
  
  // Start the server
  const serverProcess = spawn('node', ['server.js'], {
    stdio: 'inherit',
    shell: true
  });
  
  serverProcess.on('error', (err) => {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  });
  
  serverProcess.on('exit', (code) => {
    if (code !== 0) {
      console.error(`❌ Server exited with code ${code}`);
      process.exit(code);
    }
  });
  
  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n\n🛑 Shutting down server gracefully...');
    serverProcess.kill('SIGTERM');
    setTimeout(() => {
      process.exit(0);
    }, 1000);
  });
}

startServer();
