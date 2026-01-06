const fs = require('fs');
const path = require('path');
//const xsltProcessor = require('xslt-processor');
const { Xslt, XmlParser } = require('xslt-processor');
const { JSDOM } = require('jsdom');

/**
 * Transforms ABAP documentation HTML to Confluence-compatible format using XSLT
 * @param {string} html - Input HTML string to transform
 * @param {string} xsltID - Name of XSLT
 * @returns {string} Transformed HTML string
 */
async function transformABAPDocHTMLToConfluence(html, xsltID) {
  try {
    // Load XSLT transformation
    const xsltPath = path.join(__dirname, 'xsl', xsltID); // 'ABAPDocHTML_to_Confluence_v01.xslt'
    const xsltContent = fs.readFileSync(xsltPath, 'utf8');

    const dom = new JSDOM(html);
    const xhtml = dom.serialize(); // валидный XHTML

    const parser = new XmlParser();
    const xslt = new Xslt();

    // Parse XHTML and XSLT into XML documents
    const xmlDocument = parser.xmlParse(html);
    const xsltDocument = parser.xmlParse(xsltContent);

    // Apply XSLT transformation (returns string in xslt-processor@3.x)
    const result = await xslt.xsltProcess(xmlDocument, xsltDocument);
    return result;
    // Convert result back to string
    // return xsltProcessor.serialize(result);
  } catch (error) {
    console.error('XSLT transformation failed:', error.message);
    throw error;
  }
}

module.exports = transformABAPDocHTMLToConfluence;
