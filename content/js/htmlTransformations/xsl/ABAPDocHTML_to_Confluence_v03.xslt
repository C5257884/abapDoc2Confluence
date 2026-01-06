<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
    version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns="http://www.w3.org/1999/xhtml"
    exclude-result-prefixes="#default">

    <xsl:output method="html" indent="yes" encoding="UTF-8" />

    <!-- ================= ROOT ================= -->
    <xsl:template match="/">
        <td class="confluenceTd">
            <xsl:call-template name="class-header" />
            <xsl:call-template name="methods-list" />
            <xsl:call-template name="generated-footer" />
        </td>
    </xsl:template>

    <!-- ================= CLASS NAME ================= -->
    <xsl:template name="class-header">
        <h2>
            <span class="identifier objectName">
                <xsl:value-of select="//h2//span[contains(@class,'objectName')][1]" />
            </span>
        </h2>
    </xsl:template>

    <!-- ================= METHODS ================= -->
    <xsl:template name="methods-list">
        <ul>
            <xsl:for-each
                select="
        //h4[contains(@id,'-Methods')]
        /following-sibling::div[1]
        //tr[td[contains(@class,'confluenceTd')]]
      ">
                <xsl:variable name="visibility"
                    select="normalize-space(td[1])" />
        <xsl:variable name="methodName"
                    select=".//span[contains(@class,'methodName')][1]" />
        <xsl:variable
                    name="comment"
                    select=".//span[contains(@class,'abapDocComment')][1]" />

        <xsl:if
                    test="$methodName">
                    <li>
                        <span class="identifier objectName">
                            <span class="identifier methodName">

                                <!-- prefix -->
                                <xsl:choose>
                                    <xsl:when
                                        test="contains($visibility,'public') and contains($visibility,'static')">
        +s </xsl:when>
                                    <xsl:when test="contains($visibility,'public')"> + </xsl:when>
                                    <xsl:when test="contains($visibility,'private')"> - </xsl:when>
                                </xsl:choose>

                                <xsl:text> </xsl:text>
                                <xsl:value-of select="$methodName" />
                                <xsl:text>( )</xsl:text>

                                <!-- comment -->
                                <xsl:if test="$comment">
                                    <span class="abapDocComment">
                                        <xsl:text> </xsl:text>
                                        <xsl:value-of select="normalize-space($comment)" />
                                    </span>
                                </xsl:if>

                            </span>
                        </span>
                    </li>
                </xsl:if>
            </xsl:for-each>
        </ul>
    </xsl:template>

    <!-- ================= GENERATED DATE ================= -->
    <xsl:template name="generated-footer">
        <p>
            <span class="identifier objectName">
                <span class="identifier methodName">
                    <span class="abapDocComment">
                        <xsl:value-of
                            select="
              normalize-space(//*[contains(text(),'Generated on')][1])
            " />
                    </span>
                </span>
            </span>
        </p>
    </xsl:template>

</xsl:stylesheet>