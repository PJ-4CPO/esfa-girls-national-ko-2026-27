# Results verification and girls' team-form research protocol

Updated 1 December 2026. Internal research workflow for the public 2026/27 U11 girls' competition tracker. Technical forecast notes live in their individual methodology documents.

## Current source order — 1 December 2026

This section supersedes older descriptions of GPSFA as the first source for Southern Counties results. Read [the machine-readable register](source-register.json) and [latest audit](source-audit-2026-12-01.json).

1. National Cup: [ESFA draw 946](https://www.schoolsfootball.org/competitions/fixtures/year/2026-2027/946), including every round, scores, shootouts, progression and new draw.
2. Counties League: [live LeagueHub365 league](https://leaguehub365.com/c/6l6RneK4RzYsQWHZ0dcK), Fixtures, Table and Results grid.
3. Counties Cup: [live LeagueHub365 cup](https://leaguehub365.com/c/L2O1pMxXG1BfT4HnFF8o), scores and bracket.
4. League Cup: [Central & East](https://leaguehub365.com/c/c3pdPtMzAGeXKzuHSUaH) AND [Wales & West](https://leaguehub365.com/c/HmYda8fCBFNuO2upgDnI), scores and tables; GPSFA for its explicit finals allocations.
5. Sevens: [East](https://leaguehub365.com/c/M7KaxUmaPmUtJluX8jKy) AND [West](https://leaguehub365.com/c/73OTn8iTSHcZvThZylD9). Newbury are listed in West on 1 December; this supersedes the private workbook's earlier East description.
6. [Girls Trophy](https://leaguehub365.com/c/2WPJygKMuRRV8BVm5NpQ) separately; do not merge with league, Sevens or League Cup.
7. Cross-check relevant GPSFA competition pages, bulletin and girls fixture list, then official participant reports and other sources below. Use [LeagueHub365 discovery](https://leaguehub365.com/match-centre) to find newly published or missing competitions.

For every full update, record checked date, exact page and whether it was verified live, unchanged, conflicting, unreadable or out of scope. A loading shell or search snippet is insufficient. Authority depends on competition and record: a newer conflicting score is not automatically a corrected score. Preserve both published observations and seek an explicit correction or match-specific participant confirmation. A blocked/unreadable source is a coverage gap, not a no-update result. Report changes against the current tracker, distinguishing newly discovered older scores from newly played matches. Update competition results, standings, dated fixtures, Newbury fixtures, progress summaries and Q&A consistently, without exposing kickoff times or archived forecasts. User screenshots can verify the displayed table but do not establish its publisher until traced.

## Sources and publication policy

A score is eligible for verification when explicitly published by:
- the organiser or competition administrator (including a current official results grid or table);
- either participating district or county schools' football association on its official website, official match centre or identifiable official social account.

Start with the competition organiser. Cross-check the relevant official participant reports and external trackers. Sites can publish at different times and can reproduce each other's data. Record the **specific publishing association**, the original URL, publication or observation date, and exact match.

An official result for another girls' league, cup, or festival may be used in the **separate team-form register** but must not be imported into either tracked competition's league table or knockout results.

First-person coach reports and reputable media reports can add context. When there is no official result from the organiser or either participant, seek independent corroboration before presenting a third-party score as confirmed. A copy of the same syndicated source is not independent confirmation.

If official sources disagree on a fixture, score, team or date, preserve both records and mark it disputed; check which publication was subsequently corrected rather than assuming one official site is definitive.

## Authoritative tracker data
- National KO: `/data.json`; provenance: `/research/national-ko-provenance.json`.
- Southern Counties **Girls' League**: `/southern-counties-league/data.json`; provenance: `/research/southern-counties-provenance.json`.
- Southern Counties Girls’ Cup: `/southern-counties-cup/data.json`. GPSFA labels the four quarter-finals Round Two. Record a confirmed outcome on the originating tie as `result` with `winner`, the official `source` URL, and `homeScore` and `awayScore` where published. Add a `note` for penalties, a walkover or a disputed score. Later ties resolve from the named winner. Update `/newbury-fixtures/data.json` together with the cup record when Newbury’s schedule or result changes. The tab calculates match and title estimates from the current Counties League ratings and archived League Cup ratings, with a neutral rating of 1 for entrants missing from both. It uses the existing Poisson model (2.8 expected goals, rated home multiplier 1.05, ratio cap 0.45–2.2 and strength-weighted progression after a draw), a multiplier of 1 at the shared finals venue and the published bracket for exact progression probabilities. Record the actual winner when a result is confirmed.
- Relevant girls' results from other competitions: `/research/team-form-register-2026-27.json`.
- Technical forecast history and validation: `/research/national-ko-v3-methodology.md`, `/research/southern-counties-v4-methodology.md`.

## Verification and change detection

1. Use the [source register](#source-register) on each update. Check every organiser or tournament source relevant to the competitions being refreshed, then the listed participant and external sources for the teams and fixtures in scope. Include all tracked competitions in a full refresh. Record which sources returned data, which had no relevant entry and which could not be checked. For a page with embedded or dynamically loaded results, inspect the actual draw or its public fixture feed. A blank search extract does not establish that there are no updates.
2. Compare each association's published **girls'** table against the previous recorded snapshot: played, wins, draws, losses, goals for, goals against and points. Investigate any change even when the match itself is hard to locate. Record source and timestamp of each observed snapshot.
3. Cross-check the relevant season (2026/27), U11 **girls**, competition, teams, home/away orientation and score. Never use a boys', mixed or older age group's similarly named table as girls' evidence.
4. Require a published match-specific score before recording a score. Record a bye, forfeit or confirmed progression separately. Distinguish the scheduled date from the play-by deadline. In the ESFA data, only treat score fields as scores when the result status confirms a score was recorded. A status of `NONE` can carry default zeroes.
5. Save match provenance, which publisher confirmed it, source URL and access date. Official screenshots of the relevant girls' grid/table provided by the user may directly verify displayed results and help resolve stale text retrieval.
6. Correct and update the public competition results, standings, remaining fixtures and accompanying commentary when a new score meets this policy. Recalculate title probabilities as a separately validated step; do not display stale probabilities as though they include new results. Keep earlier snapshots for comparison.
7. Separate relevant external girls' form, first-person qualitative reports and opposition analysis from the official scoreboards. Add to the team-form register with source classification.
8. Do **not** write unpublished privately reported scores to the public GitHub repository, including research files.

## Source register

| Source | Use in an update |
| --- | --- |
| [ESFA 2026/27 U11 Girls 7v7 Inter-Association Cup](https://www.schoolsfootball.org/competitions/fixtures/year/2026-2027/946) | Primary National Knockout draw, match dates, venues, results, progression and play-by deadlines. If the page extract omits the draw, read the [public fixture feed for draw 946](https://www.schoolsfootball.org/public-search/collections/esfa-public-fixtures/documents/search?q=%2A&query_by=homeTeam%2CawayTeam&filter_by=competitionId%3A%3D946&per_page=150) and check competition ID 946, season 2026/27, U11 and girls. |
| [ESFA fixtures and resources](https://www.schoolsfootball.org/national-competitions/login-fixtures-results-resources) · [National competition deadlines](https://www.schoolsfootball.org/api/assets/Play-on-Dates-for-ESFA-National-Competitions---Season-2026-2030.pdf) · [Legacy girls’ competition index](https://www.esfa.co.uk/competitions/?view=girls) | Official rules and deadlines, plus historical discovery. Verify the competition format before applying a rule. |
| [GPSFA regional competitions](https://www.gpsfa.com/cups/regional-competitons/) | Compare the exact girls’ National KO draw with ESFA. Also covers neighbouring girls’ competitions for opponent research. |
| [GPSFA Southern Counties League](https://www.gpsfa.com/cups/berkshire-league/) | Dedicated girls’ results grid and standings. Reconcile scores and every table column. |
| [GPSFA Southern Counties League Cup](https://www.gpsfa.com/southern-counties-league-cup/) · [LeagueHub365 girls’ Central & East match centre](https://leaguehub365.com/c/c3pdPtMzAGeXKzuHSUaH) | GPSFA lists regional tables and finals allocations when published. LeagueHub365 supplies match-level Central & East results and standings. Check the Woking tournament programme for regional rules. |
| [GPSFA Southern Counties Cup](https://www.gpsfa.com/southern-counties-cup/) | Separate girls’ knockout draw. Confirm exact dates and kick-offs through team notices when available. |
| [GPSFA Information Board](https://www.gpsfa.com/information-board/) · [Newsdesk](https://www.gpsfa.com/newsdesk/) · [Girls’ district fixture list](https://www.gpsfa.com/gpsfa-girls-district-squad/) | Weekly results and dates, announcements, and Gloucester's own fixture details. The grid and bulletin have disagreed before. Keep both records when this happens. |
| [Surrey Schools FA competitions on SchoolsSportsHub](https://schoolssportshub.com/competitions) | External tracker and discovery source for Surrey district competitions. Verify season, age group and competition before using a result. |
| [Kent Schools FA Girls’ Super League](https://ksfa.org.uk/inter-district/season-26-27/competitions/primary-cup-draws/girls-super-league/) · [U11 Girls’ Development League](https://www.ksfa.org.uk/inter-district/season-26-27/competitions/primary-cup-draws/under-11-girls-development-league/fixtures/) · [Area 11 U11 Girls’ Cup](https://ksfa.org.uk/inter-district/season-26-27/competitions/area-11-div-competitions/under-11-girls-cup/) | Opponent results in separate competitions. The development schedule can represent a different squad. |
| Kent Schools FA district pages for [Canterbury](https://www.ksfa.org.uk/inter-district/associations/primary/canterbury-sfa/), [Maidstone](https://www.ksfa.org.uk/inter-district/associations/primary/maidstone-psfa/), [Medway](https://www.ksfa.org.uk/inter-district/associations/primary/medway-psfa/), [Thanet](https://www.ksfa.org.uk/inter-district/associations/primary/thanet-psfa/), [West Kent](https://www.ksfa.org.uk/inter-district/associations/primary/west-kent-psfa/) and [Woking](https://ksfa.org.uk/inter-district/associations/primary/woking-psfa/) | District-specific fixture cross-checks. Where they repeat the same Kent listing, count them as one publisher. |
| [Woking PSFA girls’ football](https://www.wokingprimaryschools.co.uk/girls-district-football.html) · [District events](https://www.wokingprimaryschools.co.uk/woking-psfa-fixtures---results.html) | Participant and competition discovery, with results used only when the page gives a match-specific record. |
| [Brighton Schools U11 Girls on Pitchero](https://www.pitchero.com/clubs/brightonschoolsu11/teams/296584) · [Wolverhampton Schools FA](https://www.wolverhamptonsfa.org/) · [St Albans Schools FA on X](https://x.com/StAlbansSchools) | Participant fixture and match reports. Specific report links belong in the team-form or competition provenance record. |
| [Reigate coach’s public profile](https://uk.linkedin.com/in/noah-chant-81905a363) · [Slough Schools FA 2025/26 U11 Girls](https://sites.google.com/view/slough-schools-fa/home/district-teams/u11-girls-district-team/202526) | Corroborating match context and historical standings, respectively. |
| Newbury district fixture workbook and team notices · Woking regional tournament programme dated 17 October | District schedule, subsequent fixture revisions, and event rules. Use the latest dated notice for logistics. Keep private copies and unpublished scores outside this repository. |

Add newly identified organiser, district or external tracker links here when they contribute evidence. In the update log, record match or round, each source's observation date, any conflicting values and the basis for the decision. Where a secondary listing leaves a fixture blank but the organiser publishes a result, record the organiser result and the secondary listing’s coverage gap.

## Earlier research position — 11 October 2026

- The user's direct GPSFA Girls' League screenshots show **seven** teams, including Wycombe, and explicitly show **Dacorum 1–5 Newbury**; do not confuse this with an earlier incomplete six-team text extraction.
- Previously missing or privately known scores must not be treated as official unless an eligible source publishes them.
- Continue pursuing specific official or participant reports for unresolved National KO Round One ties, and verify remaining historical league scores against their original girls' competition records.


### Southern Counties 7-a-side Cup
Schedule-only coverage in Newbury Fixtures: 12 December 2026 and 17 April 2027. See [schedule evidence and limitations](sevens-cup-schedule.md). Cross-check [GPSFA Girls District Squad](https://www.gpsfa.com/gpsfa-girls-district-squad/) and Newbury's latest team notice before adding draw, venue or opponents. Keep separate from the League Cup; no dedicated tab until substantive details are available.


## 26 November 2026 — Counties Cup results and quarter-finals
- GPSFA Girls’ Southern Counties Cup now publishes Newbury 1–0 Oxford and St Albans 1–0 Merton (Round One, 21 November). East Cornwall 0–2 Gloucester was already recorded.
- Published quarter-finals: Reigate & Banstead v St Albans; Sutton v Woking; Gloucester v Newbury; Wycombe v Hackney, listed for 6 March 2027.
- Recorded played results in Counties Cup and Newbury Fixtures, resolved the two quarter-final pairings and added Gloucester v Newbury (NB-26) to Newbury’s chronological schedule. Existing winner links determine the completed Round One and current quarter-final stage automatically.
- Ask the tracker reads the updated feeds: Newbury now have 7 wins, 1 draw and 4 losses in 12 recorded played matches, plus the Barnet advancement. Regression checks updated for the new results.
- Source checked 26 November: https://www.gpsfa.com/southern-counties-cup/ (girls’ section). No new National Cup score, league result, Sevens draw or girls’ venue verified. Sevens entries remain schedule-only with venue/opponents TBC.



## 28 November 2026 — National Cup third-round results
- Official ESFA live draw explicitly marks Maidstone 0–4 Canterbury and Swansea 2–7 Newbury FT, both dated 28 November.
- Updated National Cup cards and Newbury fixture NB-23. Newbury and Canterbury are confirmed quarter-finalists; pairings and dates remain TBC. Six other third-round ties remain unscored; default 0–0 entries without FT are not results.
- Recorded published match dates separately from play-by deadlines: Hull–Leeds and Newcastle–Barnsley 29 November; Maidstone–Canterbury, Liverpool–Rugby, Merton–SE Essex, Bolton–Stockport and Swansea–Newbury 28 November. Brighton–Bexley has no confirmed fixture date.
- Newbury season record: 8 wins, 1 draw, 4 losses from 13 played matches, plus the separate Barnet advancement; 35 goals for, 20 against, four clean sheets.
- Updated tournament journey and Ask the tracker progression answers so a completed Round Three win is recognised as quarter-final qualification without inventing a draw. Existing visual design and archived forecasts retained.
- Cross-checks: GPSFA regional draw, information board and girls league checked today; no additional verified tracked girls scores found. Official ESFA results take precedence over the lagging secondary listing.
- Source: https://www.schoolsfootball.org/competitions/fixtures/year/2026-2027/946 (Round Three, live browser inspection, 28 November).


## 28 November 2026 — Evening National Cup update
- Official ESFA Round Three tie 3.05 now explicitly shows Liverpool 9–0 Rugby, FT, dated 28 November (Maghull High School).
- Added the result and organiser provenance. Tournament journey and Ask the tracker derive three confirmed quarter-finalists (Canterbury, Liverpool, Newbury) and five unresolved ties from the shared feed.
- No quarter-final pairing or date published; Newbury’s played record is unchanged. Other unresolved default 0–0 entries are not results.
- Source: https://www.schoolsfootball.org/competitions/fixtures/year/2026-2027/946 (live official draw inspected 28 November, evening).



## 29 November 2026 — Brighton and Newcastle quarter-final qualification
- Official ESFA Round Three confirms Brighton 3–1 Bexley (28 November) and Newcastle 2–2 Barnsley after extra time (29 November), Newcastle winning the shootout 3–2.
- Match score and penalty score stored separately; Newcastle is the explicit winner. Result card retains white 2–2 score, winner/loser edge colours and a compact penalty explanation; it is not an awarded tie.
- Tournament journey and question assistant now derive five quarter-finalists: Canterbury, Brighton, Newcastle, Liverpool and Newbury. Three ties remain unresolved. No quarter-final pairings or dates invented.
- Updated question answers and regression checks for shootout progression and the played draw. Newbury season totals unchanged.
- Source: https://www.schoolsfootball.org/competitions/fixtures/year/2026-2027/946 (live browser draw inspected 29 November).



## 30 November 2026 — National Cup Round Three complete and score correction
- Official ESFA draw now confirms Hull 2–0 Leeds (29 November), Merton 5–2 SE Essex (28 November), and Bolton 2–2 Stockport AET (28 November); Stockport won 1–0 on penalties.
- Corrected Newcastle–Barnsley from the previously published 2–2 to 1–1 AET. Newcastle's 3–2 shootout win is unchanged. Prior observed score retained in the provenance correction history.
- All eight Round Three ties decided; confirmed quarter-finalists: Canterbury, Hull, Brighton, Newcastle, Liverpool, Merton, Stockport, Newbury. Tournament journey marks Round Three completed and quarter-final draw awaited. No pairings or dates invented.
- Shootout penalty fields follow home/away order; cards and question answers display the winner's shootout score first, including away winner Stockport. Played scorelines remain separate from penalties.
- Newbury fixtures and season record unchanged. Source: https://www.schoolsfootball.org/competitions/fixtures/year/2026-2027/946 (live official browser draw, 30 November evening).

## 1 December 2026 — primary-source audit and league refresh

- Added St Albans 7–0 Wycombe and St Albans 4–5 Dacorum (28 November) from the live league. All seven table rows now reconcile to 12 results. Recorded all 30 explicitly listed remaining/postponed/undated fixtures.
- National Cup matches remain current; no QF draw. Counties Cup score conflicts retained rather than silently overwritten.
- League Cup Wales & West: captured all 28 published October match scores; existing four group tables reconcile.
- Sevens West: replaced the December event placeholder with four Newbury fixtures on 12 December. April Finals/Plate entry retained; venue unconfirmed. No new tab created.
- Added AGENTS.md, source-register.json and a dated source audit so future score-update requests follow the same source order and disclose coverage gaps.


## 2 December 2026 — official National Cup quarter-final draw

ESFA live Round Four: Merton v Newbury; Stockport v Liverpool; Canterbury v Brighton; Hull v Newcastle. All play by 9 January 2027. Only Canterbury v Brighton has a confirmed fixture date (9 January) and published venue (Seaview Holiday Park). Other match dates/venues TBC. Default 0–0 values are not results.

Added round4, quarterFinals.playBy, Newbury fixture NB-30 (date null, play_by 2027-01-09), current round display and completed Round Three archive. Tournament journey and Q&A reflect published pairings and distinguish deadlines from fixture dates. No semi-final pairings inferred. No changes to prior played results, season statistics, Sevens, or unresolved Counties Cup scores.


## 2 December 2026 — dedicated Sevens Cup tracker

Created /sevens-cup/ with /sevens-cup/data.json and sevens.js/css. Both live LeagueHub365 regional fixture and zero-table pages rechecked: West and East each have five entrants and ten fixtures on 12 December. West opens by default, includes Newbury, Gloucester A/B, Oxford and Stroud. East: Merton, Reigate, St Albans, Woking A/B. No scorelines yet. Tables show an unranked dash until matches are played; no points or qualification rules inferred. Existing 17 April Finals/Plate date retained from Newbury schedule; allocation/venue/opponents unconfirmed. No kickoff times displayed or stored in the new feed.

Added Sevens Cup navigation on all six pages, preserving two-column mobile navigation. Shared outcome cards and current/complete journey styling reused. Q&A now reads six feeds, answers Sevens group/table/stage questions and routes to the Sevens page. Newbury entries remain authoritative for its four matches so totals and schedules are not duplicated. Source register points to the new data file. This supersedes earlier schedule-only / no-separate-tab notes. Update both the Sevens feed and Newbury chronological feed together when Newbury results or fixture dates change; use published tables, not assumed points/tiebreaks. Check both regional live sources during every full update.
