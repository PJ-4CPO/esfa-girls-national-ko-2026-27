# Newbury District U11 Girls competition tracker

Season 2026/27. Recovery baseline checked 10 November 2026.

## Production

- [Repository](https://github.com/PJ-4CPO/esfa-girls-national-ko-2026-27) and [live GitHub Pages tracker](https://pj-4cpo.github.io/esfa-girls-national-ko-2026-27/).
- The recovery audit matched the four live HTML pages and four data feeds to [commit ae2ae16 on main](https://github.com/PJ-4CPO/esfa-girls-national-ko-2026-27/commit/ae2ae16f5e50ae2beefcc1fa5354d146d0d2f09a) and its [Pages deployment](https://github.com/PJ-4CPO/esfa-girls-national-ko-2026-27/actions/runs/40952046518). Check the latest deployment for the current production commit when resuming.
- The tracker is static HTML, CSS and JSON. Serve the repository root locally with `python3 -m http.server 8000` and open `http://localhost:8000/`. The existing Newbury Fixtures tab was published in the baseline.
- The historical preview branches diverge from main. Start new review work from the current production base. The original chat, “00 – Newbury District Competitions Website”, is historical reference.

## Competition and data map

Use the [source register and update checklist](research/README.md#source-register) for each results refresh.

| Competition or view | Route and data | Evidence and methodology |
| --- | --- | --- |
| ESFA U11 Girls National Knockout | [Home](index.html) · [data](data.json) | [Official ESFA draw](https://www.schoolsfootball.org/competitions/fixtures/year/2026-2027/946) · [GPSFA cross-check](https://www.gpsfa.com/cups/regional-competitons/) · [provenance](research/national-ko-provenance.json) · [V3 methodology](research/national-ko-v3-methodology.md) |
| Southern Counties Girls’ League | [League](southern-counties-league/index.html) · [data](southern-counties-league/data.json) | [GPSFA girls’ grid and standings](https://www.gpsfa.com/cups/berkshire-league/) · [weekly results](https://www.gpsfa.com/information-board/) · [provenance](research/southern-counties-provenance.json) · [V4 methodology](research/southern-counties-v4-methodology.md) |
| Southern Counties Girls’ League Cup | [League Cup](southern-counties-league-cup/index.html) · [data](southern-counties-league-cup/data.json) | [GPSFA competition page](https://www.gpsfa.com/southern-counties-league-cup/) · [Central & East tournament results](https://leaguehub365.com/c/c3pdPtMzAGeXKzuHSUaH) |
| Southern Counties Girls’ Cup | [Counties Cup](southern-counties-cup/index.html) · [draw data](southern-counties-cup/data.json) · [Newbury fixtures](newbury-fixtures/data.json) | [GPSFA girls’ cup draw](https://www.gpsfa.com/southern-counties-cup/) |
| Newbury Fixtures | [Chronological tab](newbury-fixtures/index.html) · [data](newbury-fixtures/data.json) | Reconcile Newbury entries with the relevant competition source and district schedule. Keep event status and date confidence explicit. |

## Evidence and decisions

| Item | Working position at recovery |
| --- | --- |
| Reigate & Banstead 4–1 Newbury | Use the dedicated girls’ grid and standings. The weekly bulletin prints the boys’ 0–2 score in both sections. Retain the conflict in provenance. |
| Newbury 9–1 St Albans B | The bulletin places this in the Cotswold League. Exclude it from the U11 girls’ tracker. |
| Newbury v Oxford, National KO | ESFA records Newbury 4–3 Oxford City on 3 October at Trinity School. |
| Newbury v Barnet, National KO | ESFA lists 7 November at 10:00 at Trinity School. The result remains unreported. The winner faces Swansea away by the 28 November deadline. |
| Newbury v Oxford, Girls’ Southern Counties Cup | The girls’ draw lists Oxford. Use that draw when checking the district schedule and confirm kick-off and venue separately. |
| League Cup April finals | GPSFA allocates Newbury to the Girls’ Champions Trophy at Woking on 24 April 2027. The allocation formula remains unverified. |

## Backlog and release

1. Check the official ESFA draw for the Barnet outcome and later-round pairings, then recalculate forecasts when the inputs change. Verify the exact ESFA tie rule before treating it as official. Document any modelling assumption for future rounds with an unpublished draw.
2. Check the girls’ grid for new results, then reconcile dates, official standings, remaining pairings and forecasts. Keep the official championship tie-break open until verified.
3. Give fixtures stable identifiers across competition data and the chronological view in a separate change. Preserve the existing routes and neutral branding.
4. Follow the [research verification protocol](research/README.md). Check season, age group, girls’ category, competition and home/away orientation. Record the source, check date, conflicts and date confidence. Keep private reports out of the repository.
5. Review the diff and check all four pages, results, standings and model totals. Obtain approval before merging to the Pages branch. After release, confirm the deployed commit and compare the live pages and feeds with that commit.

## Presentation decision — 21 November 2026

At Paul's request, remove probabilities and predictions from every website tab. Published pages now show fixtures, results, standings, finals allocations and cup progression without title charts, match odds, archived forecasts or model explanations. Historical model inputs and research remain in the repository for reference; do not restore predictions to the website without a new request. The Newbury Fixtures page already contained no predictions. This presentation-only release does not refresh result data. Review further simplification separately after this change.

### Presentation follow-up — 21 November 2026

Remove sources, accuracy, verification and data-status panels from every website tab, including the League Cup verification banner. Preserve source registers and provenance in the repository for future checking. Keep the league points key with the league table. Avoid adding administrative validation panels back to the published pages.

### League counts and fixtures — 21 November 2026

Remove the assumed 42-match season total and progress graphic. Derive 'Recorded league results' directly from the results array. Ten published scores currently reconcile with GPSFA standings, including Reigate & Banstead 2–0 Dacorum (date unpublished). This does not establish completeness of results across the league or other competitions. Display only dated schedule entries and an explicitly postponed fixture; do not generate all possible pairings as upcoming matches. Historical model data remains archived and is not updated by this release. Further district schedule reconciliation remains open.

### Shared progress view — 21 November 2026

Paul wants a consistent progress panel across all five tabs. Shared competition-progress.js/CSS render the latest published National KO draw, the first unresolved Counties Cup round, completed League Cup regional results and next finals stage, and calendar phases for league/Newbury fixtures. Calendar phases are not completion percentages. Earlier National KO rounds are labelled 'Earlier round', never assumed complete merely because a later draw exists. Keep recorded-results counts separate from total games played. No forecasts, fixed league season totals or source/status footers are restored. The National KO introduction no longer references trophy-winning chances. Data is unchanged in this presentation release.

### Progress highlighting — 21 November 2026

Completed stages retain cyan text/lines and show a tick plus 'Completed'. Current stage has a filled cyan marker. Earlier rounds with unresolved results retain cyan with a dashed line and 'Earlier round', avoiding a false completed claim. Future stages stay grey. Removed the literal newline text accidentally displayed above the progress panels.

### Unscored progression policy — 21 November 2026

Paul authorises assumed awarded ties where published next-round progression establishes a winner but no score is published. Display 'Assumed awarded' for an inference, and 'Awarded'/'Forfeit' where explicitly established. Never invent scores or reasons for non-participation. Exclude byes, group/finals qualification and unresolved placeholders. See research/progression-policy.json. National KO now displays advancing teams for six existing forfeits and Newbury’s conceded Barnet tie; Swansea v Newbury and the chronological fixtures are synchronised. All Round Two outcomes are resolved, so progress shows completion. The Swansea match date remains TBC; 28 November is the deadline/expected date. Counties Cup adds Gloucester’s published 2–0 result; other opening ties remain pending. No further eligible awards found. Historical forecasts remain archived.

### Advancement score presentation — 21 November 2026

No-score progression uses a green A in the advancing team's home/away score position and a grey dash in the other slot, with 'Advanced' below. Awarded/forfeit/assumed classification remains as a small secondary label; no numerical score is invented. Applied to National KO, Newbury Fixtures and Counties Cup rendering. Played scores remain numerical. No results or progression changed in this visual release.

### Dates in tournament journeys — 21 November 2026

Show published dates beneath cup rounds. Counties Cup: quarter-finals 6 March 2027, semi-finals/final 15 May 2027 at Oxford City FC (GPSFA girls’ draw rechecked). League Cup: finals and trophies decided 24 April 2027. National KO stores round_dates with early-round play-by deadlines 3 October, 7 November and 28 November; later quarter/semi/final dates are unverified and display Date TBC. ESFA page was inaccessible during this check and GPSFA had no later National KO dates. Never present a play-by deadline as an arranged match date. No change to actual fixtures or results.

### Advancement typography — 21 November 2026

Removed the A badge’s separate 1.55rem/850-weight typography override. It now uses the same .score 1.25rem size, strong weight and inherited line height as numeric scores; green colour and home/away placement retained.

### Compact advancement cards — 21 November 2026

At Paul's request, keep only the green score-style A/dash on no-score advancement cards. Remove the repeated Advanced, award status and concession explanation from the card body. Keep tie identifiers, accessible winner labels and National KO award classification in the title metadata. A short key explains A/dash at the bottom of relevant tabs. Preserve all underlying award evidence and match dates/results. Keep explanations off the cards to avoid excessive height.

### Result colours — 21 November 2026

Newbury Fixtures uses green Win, red Loss, blue Draw and amber Postponed, with text as well as colour. Awarded advancement stays a green A and is not counted as a played win. Scheduled/tentative fixtures use neutral borders. Shared match-outcomes.js/CSS carry the same team colours through National KO, Counties League, League Cup and Counties Cup results: winner green with a tick, losing team red, drawn teams blue with '='. Match cards involving Newbury have an outcome-coloured left edge from Newbury's perspective; other cards identify each team rather than assuming a home-team viewpoint. Numeric scores, award evidence, progression and dates unchanged. Keys appear on the relevant pages.

### White text and outcome edges — 21 November 2026

Paul prefers all team names and scores (including A/dash) in white, with outcome colour restricted to card edges. Competition result cards use the left edge for the home team and right edge for the away team: green winner, red loser, blue both for draw. Remove winner ticks and coloured team/score typography. Preserve accessible winner/loser labels. Newbury Fixtures retains a single left edge reflecting Newbury’s result (green/red/blue), amber postponed and neutral scheduled; score/status text white. Scores, dates, advancement and results unchanged.

### Remove duplicate league document and move keys — 21 November 2026

Fixed an accidental second Counties League document/body and second rendering script appended after the first script. The page now has one header/nav/progress/table/results/upcoming section and one rendering script. Validate the whole HTML document and all IDs when editing scripts; find closing script relative to its opening tag, never the earlier external script tags. One result key appears near the top of each competition tab, with Newbury Fixtures keeping its key above the timeline. A/dash explanation consolidated into that key, with no duplicate key at the bottom. League Cup’s distinct group/combined/regional tables retained.

### Counties Cup shared fixture layout — 21 November 2026

Replace the separate compact two-column cup draw panels and cup-tie rows with the existing shared .model round sections, .fixtures grids and .fixture cards used on other competition pages. Teams sit either side of centred scores/VS/A; tie ID and FINAL/SCHEDULED beneath, with individual timing details only where available. Keep white team names/scores, shared outcome edges, top key and tournament journey. Round dates/venues remain above their fixture groups. Newbury Fixtures retains its different chronological layout. Results, dates, progression and draw unchanged.



## 21 November 2026 — Visitor usability pass
- Main URL now redirects to Newbury fixtures; National Cup lives at `/national-ko/`. All navigation updated with Newbury first; existing other competition URLs preserved.
- Newbury: Upcoming default, Results newest first, All chronological; undated awarded ties belong to resolved results. Repeated source notes omitted from cards, underlying data retained. Postponed fixtures remain unresolved; elapsed scheduled dates display result pending, never assumed scores.
- National: current draw first; completed rounds expandable; journey links open their rounds. Dynamic Newbury route summary.
- League: single table first, then upcoming and newest dated results; calendar retained below.
- League Cup: confirmed Newbury finals summary first, allocations expandable, one result list with Newbury filter, regional tables expandable. Illustrative combined ranking omitted from public page, retained in data.
- Shared compact headers/navigation, readable metadata, keyboard focus/skip link/back-to-top, table scrolling cues with sticky team/points columns. White team/score text and result edge colours retained.
- No fixture scores, dates or progression records changed. No scheduled tasks created.


## 21 November 2026 — Mobile usability verification
- Checked all five pages in browser frames at 360, 390 and 430 CSS-pixel widths. No horizontal page overflow or clipped match/team content observed.
- Added a compact Newbury Next matches summary with the first three unresolved upcoming entries. Swansea appears as expected 28 November, date unconfirmed. Existing date remains null; expected_date and play_by metadata express information already present in the note.
- Newbury cup route summaries and confirmed League Cup finals allocation now precede taller journey panels.
- Narrow tables use fixed column widths: team, played and points visible initially at 360px; team and points stay visible during horizontal scrolling. Browser verified scrollLeft 40 with team/points pinned.
- Verified Newbury Results shows 12 resolved entries (11 scores + Barnet advancement), latest dated first. League Cup Newbury filter shows six of 21 results. Existing competition cards and result edge colours retained.
- Navigation/filter controls have at least 44px height; compact headers and robust score/name columns checked.
- Temporary mobile-review.html test harness removed after verification. These are responsive browser layout checks, not physical-device or Safari tests.


## 21 November 2026 — Remove repeated next-match summary
- Removed the Coming up / Next matches panel and its renderer at the user's request; one Newbury fixture list remains.
- Upcoming view sorts expected dates alongside confirmed dates, while clearly labelling expected dates as unconfirmed. Swansea now appears in November before December fixtures. All view retains actual-date chronology; scores and confirmed dates unchanged.


## 21 November 2026 — Dates-only public presentation
- Removed kickoff times and all references to match times being unconfirmed from National Cup, League Cup, Counties Cup and Newbury fixture views.
- Match dates, expected dates, play-by deadlines and date-unconfirmed labels remain. Source time fields retained privately in repository data for record preservation and ordering, never rendered on public pages.


## 21 November 2026 — Newbury identity
- Applied orange/charcoal Newbury District visual theme across all five pages, retaining result edge colours and white team/score text.
- Original club crest downloaded from published Pitchero club logo; hosted in assets, shown at 40–44px in headers and used as favicon. Source recorded in research/newbury-branding.md.
- Web colours are design adaptations, not official colour standards. Orange selected controls use dark text for contrast. Existing navigation and fixtures preserved.


## 21 November 2026 — League Cup finals tables
- Replaced the three finals allocation lists with shared standings-style tables: #, Team, P, W, D, L, GF, GA, Pts. Eight entrants per trophy, zero match stats before play; positions shown as em dash, explicitly unranked.
- Champions Trophy/Woking table visible with Newbury highlighted; Intermediate/Bath and Plate/Oxford tables expandable. No invented finals subgroups, results or rankings. Uses published allocation data unchanged.


## 22 November 2026 — Sevens Cup dates
- Added 12 December 2026 Tournament One and 17 April 2027 Tournament Two (Finals/Plate) as Newbury event entries, using the existing workbook and public GPSFA girls schedule cross-check.
- Venue/opponents and April allocation remain unconfirmed. Events render as Newbury · tournament name rather than invented head-to-head fixtures. Competition counter now five; removed hard-coded four from the intro.
- No extra tab: published draw, current girls entrants, format and venue not found. See research/sevens-cup-schedule.md. Existing scores and dates unchanged; no times or forecasts added.


## 22 November 2026 — Ask the tracker
- Added a shared orange “Ask the tracker” launcher and accessible native dialog to all five pages.
- This is a built-in question assistant, not a generative AI service: no keys, backend, external API charges or question storage/transmission.
- `ask-tracker-engine.js` normalises the five public JSON feeds at runtime. Newbury totals use its chronological feed exclusively, preventing duplicate matches across pages; other teams have explicitly limited recorded-scoreline coverage.
- Supports team season records, competition filters and short follow-ups, result lists, goals/clean sheets, biggest win/defeat, highest combined score, next/upcoming/postponed matches, league tables, National Cup Round Three and League Cup finals allocations. Unsupported questions receive a scope/help response.
- Awards/forfeits are progression only, excluded from played wins/goals. Past scheduled fixtures without scores are flagged, not treated as upcoming. Expected dates remain labelled unconfirmed. Draw stages/deadlines are not labelled as completed matches or confirmed dates.
- Answers use DOM text nodes, never interpolate user/data strings into HTML. Load failures offer retry. No predictions, kickoff times, player information or old model values are surfaced.
- Regression tests: `node --test tests/ask-tracker.test.cjs` (8 tests). Fixtures/results were not changed.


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


## 1 December 2026 — source hierarchy and current data

Read AGENTS.md and research/source-register.json before any refresh; research/source-audit-2026-12-01.json records source observations and unresolved conflicts. Exact live LeagueHub365 competition pages are now first checks for Counties League/Cup, both League Cup regions, both Sevens regions and Girls Trophy; ESFA remains primary National Cup. GPSFA is a cross-check, not proof nothing newer exists. No automations.

League now 12 results: St Albans 7–0 Wycombe and St Albans 4–5 Dacorum, both 28 Nov. Current order Newbury, Dacorum, St Albans, Reigate, Gloucester, Wycombe, Woking. All table columns reconcile. Full published schedule is 42 entries (12 results +30 unplayed), replacing the earlier unsupported 42 assumption with explicit fixture evidence.

Newbury Sevens on 12 Dec is West, with Gloucester B, Oxford, Gloucester A and Stroud. No public venue verified. Four fixtures replace December event placeholder; April Finals/Plate remains unresolved. 29 Newbury feed entries; 13 played, record still 8W 1D 4L plus Barnet award, before resolving Cup score discrepancy.

Counties Cup Newbury–Oxford and St Albans–Merton: live LeagueHub365 says 2–0 each; GPSFA says 1–0 each. Existing 1–0 values retained with under-review label, both sources recorded. User clarification pending; do not treat as resolved. League Cup live table GA/GF discrepancies with GPSFA also preserved. West region now includes 28 original October scores and original reconciled group tables.


## 2 December 2026 — official National Cup quarter-final draw

ESFA live Round Four: Merton v Newbury; Stockport v Liverpool; Canterbury v Brighton; Hull v Newcastle. All play by 9 January 2027. Only Canterbury v Brighton has a confirmed fixture date (9 January) and published venue (Seaview Holiday Park). Other match dates/venues TBC. Default 0–0 values are not results.

Added round4, quarterFinals.playBy, Newbury fixture NB-30 (date null, play_by 2027-01-09), current round display and completed Round Three archive. Tournament journey and Q&A reflect published pairings and distinguish deadlines from fixture dates. No semi-final pairings inferred. No changes to prior played results, season statistics, Sevens, or unresolved Counties Cup scores.


## 2 December 2026 — dedicated Sevens Cup tracker

Created /sevens-cup/ with /sevens-cup/data.json and sevens.js/css. Both live LeagueHub365 regional fixture and zero-table pages rechecked: West and East each have five entrants and ten fixtures on 12 December. West opens by default, includes Newbury, Gloucester A/B, Oxford and Stroud. East: Merton, Reigate, St Albans, Woking A/B. No scorelines yet. Tables show an unranked dash until matches are played; no points or qualification rules inferred. Existing 17 April Finals/Plate date retained from Newbury schedule; allocation/venue/opponents unconfirmed. No kickoff times displayed or stored in the new feed.

Added Sevens Cup navigation on all six pages, preserving two-column mobile navigation. Shared outcome cards and current/complete journey styling reused. Q&A now reads six feeds, answers Sevens group/table/stage questions and routes to the Sevens page. Newbury entries remain authoritative for its four matches so totals and schedules are not duplicated. Source register points to the new data file. This supersedes earlier schedule-only / no-separate-tab notes. Update both the Sevens feed and Newbury chronological feed together when Newbury results or fixture dates change; use published tables, not assumed points/tiebreaks. Check both regional live sources during every full update.

## 3 December 2026 — Counties Cup assumed awarded advancements

Paul directed Newbury–Oxford and St Albans–Merton to be represented as passes after presumed opponent forfeiture. These are user-directed working assumptions, not independently verified concessions. Both feeds now store null scores and advancing winners; cup result type is assumed-awarded with awardBasis assumed. Original GPSFA 1–0 and LeagueHub365 2–0 observations remain in each result's published_observations. Cards use existing A/dash and outcome edges; no score-under-review label. Do not restore either numerical score without explicit match-specific evidence. Q&A result lists include advancements separately from played scores. Newbury: 12 played, 7W/1D/4L, 34GF/20GA, 3 clean sheets, plus two unplayed advancements (Barnet and Oxford). Quarter-final pairings/dates unchanged.


## 5 December 2026 — two Counties League results

Live LeagueHub365 fixtures, results grid and table confirm Gloucester 1–2 Newbury and Woking 1–3 Dacorum. Added both once, removed their unplayed entries and completed Newbury NB-15. League now has 14 results and 28 unplayed fixtures (42 total). Published standings order preserved: Newbury, Dacorum, St Albans, Gloucester, Reigate & Banstead, Wycombe, Woking. Newbury lead with 13 points from five games (4W/0D/1L, 19GF/10GA). All standings columns reconcile to recorded scores using 3/2/1 points.

Newbury across competitions: 13 played, 8W/1D/4L, 36GF/21GA, three clean sheets, plus two unplayed advancements. Next dated fixtures are four Sevens games on 12 December. Other competition sources were checked and unchanged; Reigate–St Albans has no score. GPSFA lags today's two league results. See research/source-audit-2026-12-05.json. Existing Counties Cup assumed awards are preserved.


## 5 December 2026 — Ask the tracker voice and all teams

Added optional browser voice input (editable transcript then Ask), exact-team selector and All teams summaries. Summary totals use recorded match scorelines and keep awards separate. Published table positions/points and team breakdowns cover Counties League, both League Cup regions and both Sevens groups. Named A/B squads remain separate; no forecasts or kickoff times added. Shared cache versions refreshed on all six pages. See research/ask-tracker.md for voice support, privacy and verification limits. Match data is unchanged.
