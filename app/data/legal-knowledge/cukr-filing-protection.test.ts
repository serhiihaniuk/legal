import { describe, expect, it } from "vitest"
import { getCaseGuideRoute } from "~/data/case-guides/routes"
import { documentGuides } from "~/data/document-library/guides"
import { legalTextPlainText } from "~/data/legal-library/legal-text"
import {
  cukrArticle42xUrl,
  cukrFilingClarificationUrl,
} from "~/data/shared/cukr-filing-protection"
import { resolveMapTopicPublication } from "./map-topic-publication"

const mapCases = [
  ["cukr-route-2026", "filing-and-fees"],
  ["ukraine-routes-2026", "separate-dates"],
] as const

describe("CUKR filing date and Article 42x protection", () => {
  it.each(mapCases)("explains the distinction in %s", (nodeId, sectionId) => {
    const publication = resolveMapTopicPublication(nodeId)
    const guide = publication?.guide
    if (guide?.kind !== "article") throw new Error("Missing CUKR article")
    const section = guide.sections.find(({ id }) => id === sectionId)
    expect(section).toBeDefined()
    const content = section!.paragraphs.map(legalTextPlainText).join(" ")
    expect(content).toContain("після 4 березня 2027 року")
    expect(content).toContain("art. 42x")
    expect(content).toContain("вимоги закону")
    const claim = publication?.unit.claims.find(
      ({ id }) => id === "article-42x-filing-date"
    )
    expect(claim?.kind).toBe("official-guidance")
    expect(claim?.basis.map(({ reference }) => reference)).toEqual([
      { kind: "external", url: cukrArticle42xUrl },
      { kind: "external", url: cukrFilingClarificationUrl },
    ])
  })

  it("publishes the later-filing possibility in the document guide", () => {
    const document = documentGuides.find(({ id }) => id === "cukr-application")!
    const section = document.explanation?.find(({ id }) => id === "choose-cukr")
    if (!section) throw new Error("Missing CUKR document section")
    const text = section.paragraphs.map(legalTextPlainText).join(" ")
    expect(text).toContain("після 04.03.2027 можливе")
    expect(text).toContain("не останнім днем подання")
    expect(document.sources.map(({ url }) => url)).toEqual(
      expect.arrayContaining([cukrArticle42xUrl, cukrFilingClarificationUrl])
    )
  })

  it("labels the default case deadline as protection, not filing closure", () => {
    const route = getCaseGuideRoute("cukr")
    const deadline = route.deadlines.find(
      ({ period }) => period === "до 04.03.2027"
    )!
    expect(legalTextPlainText(deadline.trigger)).toContain("art. 42x")
    expect(legalTextPlainText(deadline.consequence)).toContain(
      "Після 04.03.2027 подання можливе"
    )
    expect(legalTextPlainText(deadline.consequence)).toContain(
      "ця спеціальна підстава не виникає"
    )
    expect(route.sources.map(({ url }) => url)).toEqual(
      expect.arrayContaining([cukrArticle42xUrl, cukrFilingClarificationUrl])
    )
  })
})
