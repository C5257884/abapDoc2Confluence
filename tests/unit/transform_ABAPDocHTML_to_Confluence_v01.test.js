const fs = require('fs');
const path = require('path');
const transformABAPDocHTMLToConfluence = require('../../content/js/htmlTransformations/transform_ABAPDocHTML_to_Confluence_v01.js');

describe('transform_ABAPDocHTMLToConfluence', () => {
  let inputHTML;
  let expectedOutputHTML;

  beforeAll(() => {
    // Load the input HTML template
    inputHTML = fs.readFileSync(path.resolve(__dirname, '../htmlTemplates/abapDocHTMLEclipseGen.html'), 'utf8');
  });

  // test('1. should transform ABAPDoc HTML to Confluence format correctly', async () => {
  //   // Load the expected output HTML template
  //   expectedOutputHTML = fs.readFileSync(
  //   path.resolve(__dirname, '../htmlTemplates/conflDoc_v01.html'), 'utf8' );
  //   const xsltID = 'abapDocHTMLtoConflDoc_v01.xslt';
  //   const result = await transformABAPDocHTMLToConfluence(inputHTML, xsltID);
  //   expect(result).toBe(expectedOutputHTML);
  // });
  test('2. should transform ABAPDoc HTML to Confluence format correctly', async () => {
    // Load the expected output HTML template
    expectedOutputHTML = fs.readFileSync(
    path.resolve(__dirname, '../htmlTemplates/conflDoc_v02.html'), 'utf8' );
    const xsltID = 'abapDocHTMLtoConflDoc_v02.xslt';
    const result = await transformABAPDocHTMLToConfluence(inputHTML, xsltID);
    expect(result).toBe(expectedOutputHTML);
  });
});
