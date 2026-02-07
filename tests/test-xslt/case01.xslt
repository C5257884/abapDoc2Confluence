<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns="http://www.w3.org/1999/xhtml"
>
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <!-- ========================================================= -->
  <!-- ROOT -->
  <!-- ========================================================= -->
  <xsl:template match="/">
    <xsl:apply-templates select="//div[@id='content']"/>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- CONTENT -->
  <!-- ========================================================= -->
  <xsl:template match="div[@id='content']">
    <div xmlns="http://www.w3.org/1999/xhtml">
      <xsl:attribute name="id">
        <xsl:text>Class</xsl:text>
        <xsl:value-of select="normalize-space(h2/span)"/>
      </xsl:attribute>

      <!-- Class name -->
      <h2>
        <span class="identifier objectName">
          <xsl:value-of select="normalize-space(h2/span)"/>
        </span>
      </h2>

      <!-- Methods list -->
      <ul>
        <xsl:apply-templates
          select="table[preceding-sibling::h4[@id='methods']]//tr[td]"
          mode="method"
        />
      </ul>

      <!-- Footer -->
      <p>
        <span class="identifier objectName">
          <span class="identifier methodName">
            <span class="abapDocComment">
              <xsl:value-of select="normalize-space(//div[@id='footer'])"/>
            </span>
          </span>
        </span>
      </p>

    </div>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- METHOD ITEM -->
  <!-- ========================================================= -->
  <xsl:template match="tr" mode="method">
    <li>
      <span class="identifier objectName">
        <span class="identifier methodName">
          <xsl:choose>
            <!-- public static -->
            <xsl:when test="contains(td[1],'public static')">
              <xsl:text>+s </xsl:text>
            </xsl:when>

            <!-- public -->
            <xsl:when test="contains(td[1],'public')">
              <xsl:text>+ </xsl:text>
            </xsl:when>

            <!-- private -->
            <xsl:otherwise>
              <xsl:text>- </xsl:text>
            </xsl:otherwise>
          </xsl:choose>

          <!-- Method name -->
          <xsl:value-of
            select="normalize-space(.//span[contains(@class,'methodName')])"
          />
          <xsl:text>( )</xsl:text>

          <!-- Description -->
          <xsl:if test="td[last()]//span[contains(@class,'abapDocComment')]">
            <xsl:text>: </xsl:text>
            <span class="abapDocComment">
              <xsl:value-of
                select="normalize-space(td[last()]//span[contains(@class,'abapDocComment')])"
              />
            </span>
          </xsl:if>

        </span>
      </span>
    </li>
  </xsl:template>

  <!-- ========================================================= -->
  <!-- TEXT -->
  <!-- ========================================================= -->
  <xsl:template match="text()">
    <xsl:value-of select="normalize-space(.)"/>
  </xsl:template>

</xsl:stylesheet>
