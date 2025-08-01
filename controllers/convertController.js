const fs = require('fs')
const path = require('path')
const pdf = require('pdf-poppler')

const uploadDir = path.join(__dirname, '..', 'uploads')
const outputDir = path.join(__dirname, '..', 'images')

exports.convertPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).send('No PDF file uploaded.')

    // Save PDF from memory to disk
    const pdfPath = path.join(uploadDir, 'uploaded.pdf')
    fs.writeFileSync(pdfPath, req.file.buffer)

    const options = {
      format: 'png',
      out_dir: outputDir,
      out_prefix: 'page',
      page: null,
    }

    console.log('Converting PDF to images...')
    await pdf.convert(pdfPath, options)
    console.log('Conversion completed')

    res.status(200).send('PDF converted to images. Check the /images folder.')
  } catch (err) {
    console.error('Conversion error:', err.message)
    res.status(500).send('PDF to images conversion failed.')
  }
}
