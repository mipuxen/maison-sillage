import { Box, Container, Stack } from "@mui/material";
import { collectors } from "../../../lib/data/collectors";
import { initials } from "../../../lib/format";

// Burak'dagi "Active Users" / Burak's "Active Users"
export default function TopCollectors() {
  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title reveal">Top Collectors</Box>
          <Box className="category-sub reveal d1">Most pairs bought this year</Box>
          <Stack className="cards-frame">
            {collectors.length !== 0 ? (
              collectors.map((c, index) => (
                <Stack key={c.nick} className={`card reveal d${index}`}>
                  <div className="avatar" style={{ background: c.tone }}>
                    {initials(c.nick)}
                  </div>
                  <span className="member-nickname">{c.nick}</span>
                  <span className="member-pairs">{c.pairs} pairs</span>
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
