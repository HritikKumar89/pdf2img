const fs = require('fs')
const path = require('path')

const uploadDir = path.join(__dirname, '..', 'uploads')
const outputDir = path.join(__dirname, '..', 'images')

function createFolders() {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }
}

module.exports = {
  createFolders,
}
