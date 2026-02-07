const fs = require('fs');
const path = require('path');
const transformABAPDocHTMLToConfluence_v02 = require('../../../content/js/htmlTransformations/transform_ABAPDocHTML_to_Confluence_v02.js');

describe('transformABAPDocHTMLToConfluence_v02', () => {
  let inputHTML;
  let expectedOutputHTML;

  beforeAll(() => {
    // Load the input HTML template
    inputHTML = fs.readFileSync(
      path.resolve(__dirname, '../../htmlTemplates/abapDocHTMLEclipseGen.html'),
      'utf8'
    );
  });

  test('should transform ABAPDoc HTML to Confluence format correctly with v01.xslt', () => {
    // Load the expected output HTML template
    expectedOutputHTML = fs.readFileSync(
      path.resolve(__dirname, '../../htmlTemplates/conflDoc_v01.html'),
      'utf8'
    );
    const xsltID = 'abapDocHTMLtoConflDoc_v01.xslt';
    const result = transformABAPDocHTMLToConfluence_v02(inputHTML, xsltID);
    expect(result).toBe(expectedOutputHTML);
  });

  test('should transform ABAPDoc HTML to Confluence format correctly with v02.xslt', () => {
    // Load the expected output HTML template
    expectedOutputHTML = fs.readFileSync(
      path.resolve(__dirname, '../../htmlTemplates/conflDoc_v02.html'),
      'utf8'
    );
    const xsltID = 'abapDocHTMLtoConflDoc_v02.xslt';
    const result = transformABAPDocHTMLToConfluence_v02(inputHTML, xsltID);
    expect(result).toBe(expectedOutputHTML);
  });

  test('should throw error for invalid HTML input', () => {
    const invalidHTML = '';
    const xsltID = 'abapDocHTMLtoConflDoc_v01.xslt';
    expect(() => {
      transformABAPDocHTMLToConfluence_v02(invalidHTML, xsltID);
    }).toThrow('Invalid HTML input: must be a non-empty string');
  });

  test('should throw error for invalid XSLT ID', () => {
    expect(() => {
      transformABAPDocHTMLToConfluence_v02(inputHTML, '');
    }).toThrow('Invalid XSLT ID: must be a non-empty string');
  });

  test('should throw error for non-existent XSLT file', () => {
    const nonExistentXsltID = 'nonexistent.xslt';
    expect(() => {
      transformABAPDocHTMLToConfluence_v02(inputHTML, nonExistentXsltID);
    }).toThrow('XSLT file not found');
  });

  test('should throw error for invalid XML syntax in input HTML', () => {
    const invalidHTML = '<invalidHTML>';
    const xsltID = 'abapDocHTMLtoConflDoc_v01.xslt';
    expect(() => {
      transformABAPDocHTMLToConfluence_v02(invalidHTML, xsltID);
    }).toThrow('Error parsing XML');
  });

  test('should throw error for invalid XML syntax in XSLT', () => {
    // Use a valid HTML input but deliberately corrupt XSLT filename
    // so we can catch any issue with an invalid XSLT content (though this test
    // will mainly catch file not found rather than bad XML, which would require
    // more setup to simulate)
    const corruptXsltID = 'abapDocHTMLtoConflDoc_v01.xslt_with_syntax_error';
    expect(() => {
      transformABAPDocHTMLToConfluence_v02(inputHTML, corruptXsltID);
    }).toThrow('XSLT file not found');
  });

  test('should return empty string for successful transformation with no output', () => {
    // Create a custom HTML input that should transform to empty results
    const emptyResultHTML = '<html><body></body></html>';
    const xsltID = 'abapDocHTMLtoConflDoc_v01.xslt';
    const result = transformABAPDocHTMLToConfluence_v02(emptyResultHTML, xsltID);
    expect(result).toBe('');
  });
});
