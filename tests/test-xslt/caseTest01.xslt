<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <title>Transformed Output</title>
      </head>
      <body>
        <xsl:copy-of select="/html/head" />
        <h1>Hello from XML</h1>
        <p>This is the transformed output.</p>
        <xsl:for-each select="/html/body/item">
          <div class="item">
            <h2><xsl:value-of select="name" /></h2>
            <p><xsl:value-of select="description" /></p>
          </div>
        </xsl:for-each>
      </body>
    </html>
  </xsl:template>

</xsl:stylesheet>
