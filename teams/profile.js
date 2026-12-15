(async () => {
  const root = document.getElementById("profile");
  const heading = document.querySelector("h1");
  const el = (tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  try {
    const data = await TeamProfiles.load();
    const requested = new URLSearchParams(location.search).get("team");
    const name = TrackerAnswers.canonical(requested);
    root.replaceChildren();
    if (!data.teams.includes(name)) {
      if (requested) root.append(el("p", "Choose a team to view its season."));
      const list = el("ul", "");
      list.className = "team-directory model";
      for (const team of [...data.teams].sort()) list.append(el("li", team));
      root.append(list);
      return;
    }
    heading.textContent = name;
    document.title = name + " · Team profile";

    root.classList.add("dashboard");
    const page = el("div", ""),
      pick = el("select", "");
    pick.setAttribute("aria-label", "Choose team");
    const switcher = el("label", "Team ");
    switcher.className = "row";
    switcher.append(pick);
    root.append(switcher, page);
    const A = TrackerAnswers,
      D = data,
      teams = D.teams.slice().sort(),
      all = D.matches,
      labels = A.labels,
      base = "../",
      paths = {
        league: "southern-counties-league",
        national: "national-ko",
        cup: "southern-counties-cup",
        leagueCup: "southern-counties-league-cup",
        sevens: "sevens-cup",
      },
      C = A.canonical,
      colors = ["var(--g)", "var(--d)", "var(--r)"],
      esc = (s) =>
        String(s)
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;"),
      date = (s) =>
        s
          ? new Date(s + "T12:00:00Z").toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "Date TBC",
      has = (m, n) => m.home === n || m.away === n,
      played = (m) =>
        m.status === "completed" &&
        Number.isInteger(m.hs) &&
        Number.isInteger(m.as),
      done = (m) => played(m) || m.status === "advanced",
      diff = (x) => (x > 0 ? "+" + x : x),
      rank = (n) =>
        n +
        (["th", "st", "nd", "rd"][
          n % 100 >= 11 && n % 100 <= 13 ? 0 : n % 10
        ] || "th"),
      percent = (s) =>
        s.played ? Math.round((100 * s.w) / s.played) + "%" : "—";
    let ms;
    pick.innerHTML = teams
      .map((t) => "<option>" + esc(t) + "</option>")
      .join("");
    pick.onchange = () => location.assign(TeamProfiles.profileUrl(pick.value));
    function stats(s, points) {
      let values = [
          s.played,
          s.w,
          s.d,
          s.l,
          s.gf,
          s.ga,
          diff(s.gf - s.ga),
          points ?? percent(s),
        ],
        titles = [
          "Played",
          "Won",
          "Drawn",
          "Lost",
          "Goals for",
          "Against",
          "Goal diff.",
          points != null ? "Points" : "Win rate",
        ];
      return (
        "<div class=grid>" +
        values
          .map(
            (v, i) =>
              '<div class=cell style="color:' +
              [
                "white",
                ...colors,
                "white",
                "white",
                s.gf > s.ga ? colors[0] : s.gf < s.ga ? colors[2] : "white",
                "var(--o)",
              ][i] +
              '"><b>' +
              v +
              "</b><small>" +
              titles[i] +
              "</small></div>",
          )
          .join("") +
        "</div>"
      );
    }
    const outcome = (m, n) =>
      m.hs === m.as ? 1 : (m.home === n) === m.hs > m.as ? 0 : 2;
    function competition(k, n) {
      let pool = all.filter((m) => m.competition === k),
        g = pool.filter((m) => has(m, n)),
        s = A.stats(g, n),
        groups = A.tableGroups(D, k),
        group = groups.find((x) => x.rows.some((r) => C(r.name) === n)),
        r = group?.rows.find((x) => C(x.name) === n),
        events =
          k === "leagueCup"
            ? D.lc.finals.events.filter((e) => e.teams.map(C).includes(n))
            : [],
        tag = "",
        color = 0,
        notes = [],
        trail = "",
        extra = "";
      if (!g.length && !group && !events.length) return "";
      if (r && r.played) {
        tag =
          rank(r.position) +
          " of " +
          group.rows.length +
          " · " +
          r.points +
          " pts";
        notes.push(
          (r.position === 1 ? "Top of " : rank(r.position) + " in ") +
            group.name +
            " with " +
            r.points +
            " points.",
        );
      }
      if (k === "leagueCup") {
        tag =
          events.length === 1
            ? "Finals · " + events[0].name
            : "Finals place unconfirmed";
        if (events.length !== 1) color = 1;
        if (events.length === 1)
          notes.push(
            events[0].name +
              " in " +
              events[0].location +
              " on " +
              date(D.lc.finals.date) +
              ".",
          );
      }
      if (k === "sevens") {
        tag = "Finals allocation pending";
        color = 1;
      }
      if (k === "national" || k === "cup") {
        let stages =
          k === "national"
            ? [
                "Round 1",
                "Round 2",
                "Round 3",
                "Quarter-finals",
                "Semi-finals",
                "Final",
              ]
            : D.cup.rounds.map((x) => x.name);
        let rounds =
          k === "national"
            ? [
                D.national.fixtures.map((t) => t.slice(0, 2)),
                ...[
                  D.national.round2,
                  D.national.round3,
                  D.national.round4,
                ].map((rows) => rows.map((t) => t.slice(1, 3))),
              ]
            : D.cup.rounds.map((x) => x.ties.map((t) => [t.home, t.away]));
        let i = rounds
            .map((rows) => rows.some((pair) => pair.map(C).includes(n)))
            .lastIndexOf(true),
          last = g.find((m) =>
            rounds[i].some(
              (pair) => C(pair[0]) === m.home && C(pair[1]) === m.away,
            ),
          ),
          opp = last.home === n ? last.away : last.home,
          winner =
            last.winner ||
            (played(last) && last.hs !== last.as
              ? last.hs > last.as
                ? last.home
                : last.away
              : null),
          out = winner && winner !== n;
        tag =
          (out ? "Eliminated · " : winner ? "Through · " : "Still in · ") +
          stages[i];
        if (out) color = 2;
        if (out)
          notes.push(
            "Went out against " +
              opp +
              (last.meta?.penalties
                ? " on penalties"
                : played(last)
                  ? " (" + last.hs + "–" + last.as + ", home score first)"
                  : "") +
              ".",
          );
        else if (!done(last))
          notes.push(
            "Next opponent: " +
              opp +
              " · " +
              (last.date ? date(last.date) : last.playBy ? "play by " + date(last.playBy) : date(last.date)) +
              ".",
          );
        if (k === "national" && i === 3)
          notes.push("One of eight quarter-finalists from 45 entrants.");
        trail =
          "<div class=trail>" +
          stages
            .filter((t) => t !== "Third-place play-off")
            .map(
              (t, j) =>
                '<span style="color:' +
                (j === i
                  ? out
                    ? colors[2]
                    : "var(--o)"
                  : j < i
                    ? colors[0]
                    : "var(--m)") +
                '">' +
                (j === 0 && !rounds[0].flat().map(C).includes(n) ? "Bye" : t) +
                "</span>",
            )
            .join("") +
          "</div>";
      }
      if (s.played) {
        let peers = (group ? group.rows.map((x) => C(x.name)) : teams)
          .map((t) => A.stats(pool, t))
          .filter((x) => x.played);
        if (
          peers.length > 1 &&
          peers.some((p) => p.played >= 2) &&
          (!r || s.played === r.played)
        ) {
          for (let [metric, label] of [
            [(x) => x.gf, "most goals scored (" + s.gf + ")"],
            [
              (x) => x.gf - x.ga,
              "best goal difference (" + diff(s.gf - s.ga) + ")",
            ],
            [(x) => x.clean, "most clean sheets (" + s.clean + ")"],
          ]) {
            let v = metric(s);
            if (v > 0 && v === Math.max(...peers.map(metric)))
              notes.push(
                (peers.filter((x) => metric(x) === v).length > 1
                  ? "Joint "
                  : "") +
                  label +
                  ".",
              );
          }
          let avg = s.gf / s.played,
            pos = 1 + peers.filter((x) => x.gf / x.played > avg).length;
          if (k === "national" && pos <= 3 && s.played >= 2)
            notes.unshift(
              (peers.filter((x) => x.gf / x.played === avg).length > 1
                ? "Joint "
                : "") +
                rank(pos) +
                " for scoring rate at " +
                Number(avg.toFixed(2)) +
                " goals per game.",
            );
        }
        if (
          !s.l &&
          s.played >= 2 &&
          !g.some((m) => m.meta?.penalties && m.winner !== n)
        )
          notes.push(
            "Unbeaten in " + s.played + " games before any penalty shoot-outs.",
          );
        if (s.w && s.played >= 2) notes.push("Win rate of " + percent(s) + ".");
        if (
          s.gf &&
          s.played > 1 &&
          !notes.some((t) => t.includes("scoring rate"))
        )
          notes.push(
            Number((s.gf / s.played).toFixed(2)) + " goals scored per game.",
          );
      }
      if (s.awards)
        extra =
          "<small>Advanced without a recorded score · excluded from totals</small>";
      return (
        "<details " +
        (k === "league" || ms.every((m) => m.competition === k) ? "open" : "") +
        "><summary><span><strong>" +
        labels[k] +
        "</strong><small>" +
        s.w +
        "W · " +
        s.d +
        "D · " +
        s.l +
        "L" +
        (r && k !== "league" ? " · " + rank(r.position) + " in group" : "") +
        '</small></span><span class=tag style="color:' +
        colors[color] +
        '">' +
        esc(tag || "Awaiting results") +
        "</span></summary>" +
        stats(s, r?.points) +
        trail +
        extra +
        "<ul>" +
        notes
          .slice(0, 5)
          .map((t) => "<li>" + esc(t[0].toUpperCase() + t.slice(1)) + "</li>")
          .join("") +
        '</ul><a href="' +
        base +
        paths[k] +
        '/" target="_blank" rel="noopener">View ' +
        labels[k] +
        " →</a></details>"
      );
    }
    function card(m) {
      let link = (t) =>
          teams.includes(t)
            ? '<a href="?team=' + encodeURIComponent(t) + '">' + esc(t) + "</a>"
            : "<span>" + esc(t) + "</span>",
        adv = m.status === "advanced",
        post = m.status === "postponed",
        edge = (t) =>
          post
            ? "#ffbc47"
            : m.winner
              ? colors[m.winner === t ? 0 : 2]
              : played(m)
                ? colors[outcome(m, t)]
                : "var(--l)",
        p = m.meta?.penalties;
      return (
        '<div class=match style="--left:' +
        edge(m.home) +
        ";--right:" +
        edge(m.away) +
        '"><div>' +
        link(m.home) +
        "<b>" +
        (played(m)
          ? m.hs + "–" + m.as
          : adv
            ? m.winner === m.home
              ? "A –"
              : "– A"
            : m.event
              ? ""
              : "v") +
        "</b>" +
        link(m.away) +
        "</div><small>" +
        [
          labels[m.competition],
          m.event,
          m.venue,
          post
            ? "Postponed"
            : m.date
              ? date(m.date)
              : m.playBy
                ? "Play by " + date(m.playBy)
                : m.expected
                  ? "Expected " + date(m.expected)
                  : done(m)
                    ? ""
                    : date(),
          adv ? "A = advanced" : "",
          p ? "Pens " + p.home + "–" + p.away : "",
        ]
          .filter(Boolean)
          .map(esc)
          .join(" · ") +
        "</small></div>"
      );
    }
    function lists(full = false) {
      const filter = document.getElementById("filter"),
        matches = document.getElementById("matches");
      let games = ms.filter(
          (m) => !filter.value || m.competition === filter.value,
        ),
        sort = (a, b) =>
          String(a.date || a.playBy || "9999").localeCompare(
            b.date || b.playBy || "9999",
          ),
        up = games.filter((m) => !done(m)).sort(sort),
        past = games
          .filter(done)
          .sort(sort)
          .reverse()
          .sort((a, b) => !!b.date - !!a.date);
      matches.innerHTML = [
        ["Fixtures", up],
        ["Results", full ? past : past.slice(0, 5)],
      ]
        .map(
          ([title, arr]) =>
            "<section><h2>" +
            title +
            "</h2>" +
            (arr.map(card).join("") || "<small>None recorded</small>") +
            (title === "Results" && past.length > 5
              ? "<button id=more>" +
                (full
                  ? "Show latest five"
                  : "All " + past.length + " results") +
                "</button>"
              : "") +
            "</section>",
        )
        .join("");
      const more = document.getElementById("more");
      if (more)
        more.onclick = () => {
          lists(!full);
          if (full) filter.scrollIntoView({ block: "center" });
        };
    }
    function render() {
      let n = name;
      if (!teams.includes(n)) n = "Newbury";
      pick.value = n;
      ms = all.filter((m) => has(m, n));
      let s = A.stats(ms, n),
        form = ms
          .filter((m) => played(m) && m.date)
          .sort((a, b) => a.date.localeCompare(b.date))
          .slice(-5),
        opts = Object.keys(paths).filter((k) =>
          ms.some((m) => m.competition === k),
        );
      let wins = ms
          .filter((m) => played(m) && outcome(m, n) === 0)
          .sort((a, b) => Math.abs(b.hs - b.as) - Math.abs(a.hs - a.as)),
        best = wins[0];
      let highlight = best
        ? '<p style="margin:9px 0">Biggest win · <strong>' +
          Math.max(best.hs, best.as) +
          "–" +
          Math.min(best.hs, best.as) +
          "</strong> against " +
          esc(best.home === n ? best.away : best.home) +
          " · " +
          labels[best.competition] +
          "</p>"
        : "";
      page.innerHTML =
        '<div class="profile-intro row"><div><div class=cap>Season overview</div><small>' +
        opts.length +
        " competition" +
        (opts.length === 1 ? "" : "s") +
        "</small></div>" +
        (form.length
          ? "<div><small>Recent form · latest right</small><div class=form>" +
            form
              .map(
                (m) =>
                  '<b title="' +
                  date(m.date) +
                  '" style="background:' +
                  colors[outcome(m, n)] +
                  '">' +
                  "WDL"[outcome(m, n)] +
                  "</b>",
              )
              .join("") +
            "</div></div>"
          : "") +
        "</div><section><h2>Season record</h2>" +
        stats(s) +
        (s.played
          ? "<div class=bar>" +
            [s.w, s.d, s.l]
              .map((x, i) =>
                x
                  ? '<i style="flex:' +
                    x +
                    ";background:" +
                    colors[i] +
                    '"></i>'
                  : "",
              )
              .join("") +
            "</div><p>" +
            s.clean +
            " clean sheet" +
            (s.clean === 1 ? "" : "s") +
            " · " +
            Number((s.gf / s.played).toFixed(2)) +
            " goals per game</p>"
          : "<p>No scores recorded.</p>") +
        highlight +
        (s.awards
          ? "<small>Advanced " +
            s.awards +
            " time" +
            (s.awards === 1 ? "" : "s") +
            " without a recorded score.</small>"
          : "") +
        "</section><h2 class=title>Competitions</h2>" +
        Object.keys(paths)
          .map((k) => competition(k, n))
          .join("") +
        '<div class="row title"><h2>Matches</h2><select id=filter aria-label="Filter matches"><option value="">All competitions</option>' +
        opts
          .map((k) => '<option value="' + k + '">' + labels[k] + "</option>")
          .join("") +
        "</select></div><div id=matches></div>";
      const filter = document.getElementById("filter");
      filter.onchange = () => lists();
      lists();
    }
    render();
    const askTeam = document.getElementById("ask-team");
    if (askTeam) {
      if (!Array.from(askTeam.options).some((o) => o.value === name))
        askTeam.add(new Option(name, name));
      askTeam.value = name;
      askTeam.dispatchEvent(new Event("change"));
    }
  } catch {
    root.textContent = "Season records could not load. Refresh to try again.";
  }
})();
