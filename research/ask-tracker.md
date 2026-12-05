# Built-in question assistant

The assistant reads the same five public JSON feeds as the tracker. All arithmetic runs in the browser; it does not call an AI provider, store conversations, or send questions to a server. It supports a defined set of question patterns rather than unrestricted conversation.

Newbury's chronological entries are the single source for its matches, including competition, dates and results. Its appearances in other feeds are excluded from aggregation. Other teams use available match-level records; regional standings without scorelines are not reconstructed into invented matches. Their answers explicitly describe recorded-scoreline coverage.

Only numeric scores on completed matches contribute to wins, draws, losses, goals, clean sheets and margins. Awarded ties are separate advancements. Scheduled, tentative and postponed fixtures do not contribute. Biggest win/defeat uses goal margin and returns ties. Highest-scoring match uses combined goals.

Upcoming answers omit past scheduled dates, flag earlier fixtures with missing results, and distinguish expected from confirmed dates. Cup deadlines remain deadlines. Later draw stages are not proof of completed matches.

Routine updates require no assistant changes: it reads current JSON on its first question after a page load. Failed loads are not cached; another question retries.

Calculation regression checks: `node --test tests/ask-tracker.test.cjs`.


## 5 December 2026 — voice and team summaries

Ask the tracker now has a team selector populated from the same six stored feeds, plus an All teams choice. Named summaries and competition-scoped all-team summaries show played P/W/D/L, goals, goal difference, clean sheets and separate unplayed advancements. Named summaries include competition breakdowns and published table rows; all-team summaries include relevant table positions/points. Published League Cup table figures stay separate from computed match totals because source discrepancies exist. League Cup table queries support Central & East and all four Wales & West groups. A/B squads remain distinct. No rankings or points are invented for unplayed Sevens groups.

Voice is browser SpeechRecognition/webkitSpeechRecognition, en-GB, single utterance, user initiated. It fills the editable question field without submitting. Permission denial, no speech, network failure, missing microphones and unsupported browsers retain typed input and provide a typing/keyboard-microphone fallback. Recognition aborts on close, page hide or submit; stale events cannot overwrite text. No recording is stored by the tracker. The inline disclosure explains that the browser speech provider may process audio remotely. Actual speech recognition availability depends on the browser/device/service. Regression tests exercise recognition events with a fake provider; end-to-end audio requires a real supported device and microphone permission.

All six pages load the shared voice controller, UI, answer engine and stylesheet with a new cache version.
