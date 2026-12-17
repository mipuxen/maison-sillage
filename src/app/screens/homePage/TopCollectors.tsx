import { Box, Container, Stack } from "@mui/material";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import { collectors } from "../../../lib/data/collectors";
import { initials, money } from "../../../lib/format";

// Burak'dagi "Active Users" / Burak's "Active Users"
// Ko'p sarflagan yuqorida / the biggest spender comes first
const ranked = collectors.slice().sort((a, b) => b.spent - a.spent);

export default function TopCollectors() {
  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title reveal">Top Collectors</Box>
          <Box className="category-sub reveal d1">The ones who spent the most on the wall this year</Box>
          <Stack className="cards-frame">
            {ranked.length !== 0 ? (
              ranked.map((c, index) => (
                <Stack
                  key={c.nick}
                  className={`card reveal d${index}${index === 0 ? " top-one" : ""}`}
                >
                  <span className="collector-rank">#{index + 1}</span>
                  <div className="avatar" style={{ background: c.tone }}>
                    {c.image ? <img src={c.image} alt={c.nick} loading="lazy" /> : initials(c.nick)}
                  </div>
                  <span className="member-nickname">{c.nick}</span>
                  {c.badge ? (
                    <span className="collector-badge">
                      <WorkspacePremiumOutlinedIcon sx={{ fontSize: 15 }} /> {c.badge}
                    </span>
                  ) : null}
                  <span className="collector-spent">{money(c.spent)}</span>
                  <span className="member-pairs">{c.pairs} pairs</span>
                  <p className="collector-note">{c.note}</p>
                </Stack>
              ))
            ) : (
              <Box className="no-data">No active users!</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
