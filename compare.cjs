const fs = require('node:fs');
const { changes } = require('./diff.js');

const paths = process.argv.slice(2);
if (paths.length !== 2 || paths.every(path => path === '-')) {
  console.error('Usage: node compare.cjs before.json after.json (use - for one input from stdin)');
  process.exitCode = 2;
} else {
  try {
    const [before, after] = paths.map(path =>
      fs.readFileSync(path === '-' ? 0 : path, 'utf8').replace(/^\uFEFF/, '')
    );
    const rows = changes(before, after).map(([setting, oldValue, newValue]) => {
      const row = { setting };
      if (oldValue !== 'Absent') row.before = JSON.parse(oldValue);
      if (newValue !== 'Absent') row.after = JSON.parse(newValue);
      return row;
    });
    console.log(JSON.stringify(rows, null, 2));
    process.exitCode = rows.length ? 1 : 0;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
