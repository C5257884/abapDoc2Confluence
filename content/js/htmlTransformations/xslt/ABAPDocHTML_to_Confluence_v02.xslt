<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
    version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="html" encoding="UTF-8" indent="no" />

    <!-- Main template matching the root -->
    <xsl:template match="/">
        <td class="confluenceTd">
            <!-- Process the class header -->
            <xsl:apply-templates select="//h2[contains(@id, 'Class')]" />

            <!-- Process the methods list -->
            <ul>
                <xsl:apply-templates
                    select="//h4[text()='Methods']/following-sibling::div[1]/table/tbody/tr"
                    mode="method" />
            </ul>

            <!-- Process the generated date (assuming it's at the end) -->
            <p>
                <span class="identifier objectName">
                    <span class="identifier methodName">
                        <span class="abapDocComment">
                            <xsl:value-of
                                select="//br[following-sibling::text()[contains(., 'Generated on')]]/following-sibling::text()" />
                        </span>
                    </span>
                </span>
            </p>
        </td>
    </xsl:template>

    <!-- Template for class header -->
    <xsl:template match="h2">
        <h2>
            <xsl:attribute name="id">
                <xsl:value-of
                    select="concat(substring-before(@id, '-Class'), '-', span[@class='identifier objectName']/text())" />
            </xsl:attribute>
            <span class="identifier objectName">
                <xsl:value-of select="span[@class='identifier objectName']/text()" />
            </span>
        </h2>
    </xsl:template>

    <!-- Template for each method row -->
    <xsl:template match="tr" mode="method">
        <li>
            <span class="identifier objectName">
                <!-- Determine visibility symbol -->
                <xsl:variable name="visibility" select="normalize-space(td[1]/text())" />
                <xsl:choose>
                    <xsl:when test="contains($visibility, 'private')">-</xsl:when>
                    <xsl:when test="contains($visibility, 'public static')">+s</xsl:when>
                    <xsl:when test="contains($visibility, 'public')">+</xsl:when>
                    <xsl:otherwise>-</xsl:otherwise> <!-- Default to private -->
                </xsl:choose>
                <!-- Method name and empty params ( ) -->
                <span class="identifier methodName">
                    <xsl:value-of select="normalize-space(td[2]/div/table/tbody/tr[1]/td/text())" />
        ( ) <!-- Add documentation comment if present -->
          <xsl:if test="td[3]/* or td[3]/text()[normalize-space(.) != '']">
                        <span class="abapDocComment">
                            <xsl:value-of
                                select="normalize-space(td[3]/span[@class='abapDocComment']/text() | td[3]/text()[normalize-space(.) != ''])" />
                        </span>
                    </xsl:if>
                </span>
            </span>
        </li>
    </xsl:template>

    <!-- Ignore other elements -->
    <xsl:template match="*" />

</xsl:stylesheet>