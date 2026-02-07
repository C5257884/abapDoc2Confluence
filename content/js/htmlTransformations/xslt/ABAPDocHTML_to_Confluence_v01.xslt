<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">

  <!-- Identity transform for elements that we don't explicitly handle -->
  <xsl:template match="@*|node()">
    <xsl:copy>
      <xsl:apply-templates select="@*|node()" />
    </xsl:copy>
  </xsl:template>

  <!-- Template for transforming h2 elements with specific attributes -->
  <xsl:template
    match="h2[@id='Test:ГенерациядокументациидляSAPABAPDict.objects-ClassCL_SEDI_ABAP_DOC_EXPORT']">
    <h2>
      <xsl:attribute name="id">
    Transformed:ГенерациядокументациидляSAPABAPDict.objects-ClassCL_SEDI_ABAP_DOC_EXPORT</xsl:attribute>
      <xsl:apply-templates select="node()" />
    </h2>
  </xsl:template>

  <!-- Template for removing specific spans -->
  <xsl:template match="span[contains(@class, 'identifier')]" />
</xsl:stylesheet>