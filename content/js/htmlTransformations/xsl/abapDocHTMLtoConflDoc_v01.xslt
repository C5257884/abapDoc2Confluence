<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
>

  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <!-- ========================================================= -->
  <!-- ROOT -->
  <!-- ========================================================= -->
  <xsl:template match="/">
    <div>
      <xsl:apply-templates select="//div[@id='content']"/>
    </div>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- CONTENT -->
  <!-- ========================================================= -->
  <xsl:template match="div[@id='content']">

    <div>
      <!-- Class header -->
      <xsl:apply-templates select="h2"/>
      <xsl:apply-templates select="p[1]"/>

      <!-- Documentation -->
      <xsl:apply-templates select="h4[.='Documentation']"/>
      <xsl:apply-templates select="span[@title='Short Text']"/>
      <xsl:apply-templates select="span[contains(@class,'abapDocComment')]"/>

      <!-- Attributes -->
      <xsl:apply-templates select="h4[@id='attributes']"/>
      <xsl:apply-templates select="table[preceding-sibling::h4[@id='attributes']]"/>

      <!-- Methods -->
      <xsl:apply-templates select="h4[@id='methods']"/>
      <xsl:apply-templates select="table[preceding-sibling::h4[@id='methods']]"/>

      <br/>
      <xsl:value-of select="//div[@id='footer']"/>
    </div>

  </xsl:template>

  <!-- ========================================================= -->
  <!-- HEADERS -->
  <!-- ========================================================= -->
  <xsl:template match="h2">
    <h2>
      <xsl:apply-templates/>
    </h2>
  </xsl:template>

  <xsl:template match="h4">
    <h4>
      <xsl:value-of select="."/>
    </h4>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- PARAGRAPH -->
  <!-- ========================================================= -->
  <xsl:template match="p">
    <p>
      <xsl:value-of select="."/>
    </p>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- TEXT -->
  <!-- ========================================================= -->
  <xsl:template match="span[@title='Short Text']">
    <span title="Short Text">
      <xsl:value-of select="normalize-space(.)"/>
    </span>
  </xsl:template>

  <xsl:template match="span[contains(@class,'abapDocComment')]">
    <span class="abapDocComment">
      <xsl:text> </xsl:text>
      <xsl:value-of select="normalize-space(.)"/>
    </span>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- TABLES -->
  <!-- ========================================================= -->
  <xsl:template match="table">
    <div class="table-wrap">
      <table class="wrapped confluenceTable">
        <thead>
          <tr>
            <xsl:for-each select="thead/tr/th">
              <th class="confluenceTh">
                <xsl:value-of select="normalize-space(.)"/>
              </th>
            </xsl:for-each>
          </tr>
        </thead>
        <tbody>
          <xsl:apply-templates select="tr"/>
        </tbody>
      </table>
    </div>
  </xsl:template>

  <xsl:template match="tr">
    <tr>
      <xsl:apply-templates select="td"/>
    </tr>
  </xsl:template>

  <xsl:template match="td">
    <td class="confluenceTd">
      <xsl:apply-templates/>
    </td>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- IDENTIFIERS -->
  <!-- ========================================================= -->
  <xsl:template match="span[contains(@class,'identifier')]">
    <span class="{@class}">
      <xsl:value-of select="."/>
    </span>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- DEFAULT -->
  <!-- ========================================================= -->
  <xsl:template match="text()">
    <xsl:value-of select="normalize-space(.)"/>
  </xsl:template>

</xsl:stylesheet>
