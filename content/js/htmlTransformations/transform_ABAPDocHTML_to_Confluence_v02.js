const fs = require('fs');
const path = require('path');

/**
 * Transforms ABAP documentation HTML to Confluence-compatible format using XSLT
 * @param {string} htmlString - Input HTML string to transform
 * @param {string} xsltID - Name of XSLT file (without extension) in the xsl directory
 * @returns {string} Transformed HTML string
 * @throws Will throw an error if the HTML input is invalid or if the XSLT file cannot be found/read
 */
function transformABAPDocHTMLToConfluence_v02(htmlString, xsltID) {
  // Validate input parameters
  if (typeof htmlString !== 'string' || !htmlString.trim()) {
    throw new Error('Invalid HTML input: must be a non-empty string');
  }
  if (typeof xsltID !== 'string' || !xsltID.trim()) {
    throw new Error('Invalid XSLT ID: must be a non-empty string');
  }

  // Construct the XSLT file path
  const xsltPath = path.join(__dirname, 'xsl', xsltID);
  // Check if XSLT file exists
  if (!fs.existsSync(xsltPath)) {
    throw new Error(`XSLT file not found: ${xsltPath}`);
  }

  try {
    // Read the XSLT content
    const xsltString = fs.readFileSync(xsltPath, 'utf8');

    // Parse the HTML and XSLT documents
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(htmlString, 'text/html');
    const xsltDoc = parser.parseFromString(xsltString, 'application/xml');

    // Check for parse errors
    const parseError = xmlDoc.querySelector('parsererror') ||
                      xsltDoc.querySelector('parsererror');
    if (parseError) {
      throw new Error(`Error parsing XML: ${parseError.textContent}`);
    }

    // Apply the XSLT transformation
    const processor = new XSLTProcessor();
    processor.importStylesheet(xsltDoc);
    const resultFragment = processor.transformToFragment(xmlDoc, document);

    // Return the transformed HTML
    return resultFragment.firstChild ? resultFragment.firstChild.outerHTML : '';
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(`XSLT file could not be found: ${xsltPath}`);
    } else {
      throw new Error(`Transformation failed: ${error.message}`);
    }
  }
}

module.exports = transformABAPDocHTMLToConfluence_v02;
