# Meetings and Communication Records

> **Sample / demo data.** Every client, person, budget, date, conversation and decision in this file is fictional and was generated for demonstrating an SDLC management platform. It is not an actual PepsiCo or IBM record. Names use sample identities; emails use reserved example domains.

Distinguishes internal IBM communication from PepsiCo client communication and formal approval notes.

## COM-01 - Project kickoff
| Field | Value |
|---|---|
| Date | 2026-05-04 |
| Kind | Client meeting |
| Visibility | Client-visible |
| Participants | Laura Bennett, Hannah Lee, Marcus Reed, Rachel Kim, Alex Morgan, Sarah Johnson, David Wilson |

**Summary.** Agreed objectives, governance, weekly status call (Thursdays) and approval routing: Laura Bennett for design and UAT, Marcus Reed for corporate content pages, Hannah Lee for security and privacy.

**Actions.** Alex to issue charter by 15 May. Laura to name content owners per page.

## COM-02 - Requirements workshop: Homepage and Global Navigation
| Field | Value |
|---|---|
| Date | 2026-06-10 |
| Kind | Client meeting |
| Visibility | Client-visible |
| Participants | Laura Bennett, Kevin Ortiz, Sarah Johnson, Emily Carter, Alex Morgan |

**Summary.** Walked through the current site analytics. Visitors mostly arrive for brands, news and careers. Agreed a mega menu with five top-level items and a homepage built from CMS blocks.

**Actions.** Sarah to draft homepage user stories by 19 June.

## COM-03 - Master SRS sign-off
| Field | Value |
|---|---|
| Date | 2026-06-26 |
| Kind | Formal approval note |
| Visibility | Client-visible |
| Participants | Laura Bennett, Hannah Lee, Marcus Reed, Alex Morgan, Sarah Johnson |

**Summary.** Master SRS v1.0 (PCW-REQ-001) approved with eight business requirements and eight non-functional requirements.

**Actions.** Module-level SRS sections continue per module schedule.

## COM-04 - Architecture review board
| Field | Value |
|---|---|
| Date | 2026-07-28 |
| Kind | Internal meeting |
| Visibility | Internal |
| Participants | David Wilson, Daniel Thomas, Olivia Martin, James Anderson, Noah Wilson, Grace Miller, Alex Morgan |

**Summary.** Reviewed PCW-ARC-001. Feedback: cache at the API gateway, not the frontend; keep preview traffic uncached; add rate limiting before the contact endpoint.

**Actions.** David to update architecture to v1.1 by 31 July.

## COM-05 - Homepage design review
| Field | Value |
|---|---|
| Date | 2026-08-06 |
| Kind | Client meeting |
| Visibility | Client-visible |
| Participants | Laura Bennett, Kevin Ortiz, Emily Carter, Alex Morgan |

**Summary.** Homepage designs approved subject to higher caption contrast on the brand strip.

**Actions.** Emily to update frames; approval recorded 14 Aug.

## COM-06 - About PepsiCo content review
| Field | Value |
|---|---|
| Date | 2026-10-20 |
| Kind | Client meeting |
| Visibility | Client-visible |
| Participants | Marcus Reed, Olivia Martin, Sarah Johnson, Alex Morgan |

**Summary.** Legal requested rewording of several history entries. Page cannot be final for R1.

**Actions.** Alex to raise CR-002 and propose R1.1.

## COM-07 - R1 go/no-go
| Field | Value |
|---|---|
| Date | 2026-11-12 |
| Kind | Formal approval note |
| Visibility | Client-visible |
| Participants | Laura Bennett, Hannah Lee, Alex Morgan, Sophia Taylor, Noah Wilson, David Wilson |

**Summary.** GO for R1 on 16 November: all R1 test cases passed, no open Critical/High defects, rollback rehearsed on staging.

**Actions.** Noah to run release on 16 Nov 07:00 ET.

## COM-08 - ESG dataset follow-up
| Field | Value |
|---|---|
| Date | 2026-11-27 |
| Kind | Client email |
| Visibility | Client-visible |
| Participants | Alex Morgan, Nadia Farouk, Laura Bennett |

**Summary.** Reminder that the FY2025 sample ESG dataset (due 27 Nov) has not arrived; Sustainability charts are blocked.

**Actions.** Nadia to confirm a new date.

## COM-09 - Contact Us privacy review
| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Kind | Client meeting |
| Visibility | Client-visible |
| Participants | Hannah Lee, Laura Bennett, Sarah Johnson, Daniel Thomas, Alex Morgan |

**Summary.** Hannah required explicit consent, a visible retention notice and EU routing before build. Recorded as CR-004.

**Actions.** Sarah to update SRS; David to assess design impact by 15 Dec.

## COM-10 - Weekly delivery stand-up
| Field | Value |
|---|---|
| Date | 2026-12-09 |
| Kind | Internal meeting |
| Visibility | Internal |
| Participants | Alex Morgan, David Wilson, Sophia Taylor, Michael Brown, Daniel Thomas, Olivia Martin, Ethan Davis, Noah Wilson |

**Summary.** R1.1 checklist complete. Reviews are the bottleneck: PR #162 idle since 3 Dec. RSS timezone fix in progress. Sustainability still blocked.

**Actions.** David to review #162 on 11 Dec. Sophia to add missing News test case.

## COM-11 - Weekly client status call
| Field | Value |
|---|---|
| Date | 2026-12-10 |
| Kind | Client meeting |
| Visibility | Client-visible |
| Participants | Laura Bennett, Marcus Reed, Nadia Farouk, Alex Morgan |

**Summary.** Shared status report. Marcus confirmed final About PepsiCo content for the 14 Dec release; Laura will review Search design on 14 Dec; ESG data expected 15 Dec.

**Actions.** Alex to circulate SR-03 on 11 Dec.
