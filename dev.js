const { spawn } = require('child_process');
const path = require('path');

function runService(name, cwd, command, args) {
  const proc = spawn(command, args, {
    cwd: path.join(__dirname, cwd),
    shell: true,
    stdio: 'inherit',
  });

  proc.on('close', (code) => {
    console.log(`[${name}] exited with code ${code}`);
  });

  return proc;
}

console.log('Starting D.R Enterprises (Backend --watch + Frontend Vite HMR)...');

const backend = runService('Backend', 'backend', 'npm', ['run', 'dev']);
const frontend = runService('Frontend', 'frontend', 'npm', ['run', 'dev']);

process.on('SIGINT', () => {
  backend.kill();
  frontend.kill();
  process.exit();
});
