const fs = require('fs');

const UPDATE_INTERVAL = 1000;

const directoryPath = process.argv[2];

let prevFiles = new Set();
let firstScan = true;

function watchDirectory() {
  fs.readdir(directoryPath, (err, files) => {
    if (err) {
      console.error('Ошибка при чтении директории:', err);
      process.exit(err.errno);
    }

    if (firstScan) {
      firstScan = false;

      prevFiles = new Set(files);
      return;
    }

    const currFiles = new Set(files);

    currFiles.forEach(file => {
      if (!prevFiles.has(file)) {
        console.log(`Добавлен новый файл ${file}`);
      }
    });

    prevFiles.forEach(file => {
      if (!currFiles.has(file)) {
        console.log(`${file} удален`);
      }
    })

    prevFiles = currFiles;
  });
}

setInterval(watchDirectory, UPDATE_INTERVAL);
