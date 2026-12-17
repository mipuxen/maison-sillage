import { Box, Container, Stack } from "@mui/material";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import { collectors } from "../../../lib/data/collectors";
import { initials, money } from "../../../lib/format";
import { useI18n } from "../../../lib/i18n";

// Burak'dagi "Active Users" / Burak's "Active Users"
// Ko'p sarflagan yuqorida / the biggest spender comes first
const ranked = collectors.slice().sort((a, b) => b.spent - a.spent);
const topSpent = ranked.length ? ranked[0].spent : 1;
const totalSpent = ranked.reduce((sum, c) => sum + c.spent, 0);

export default function TopCollectors() {
  const { t, loc } = useI18n();
  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title reveal">{t("col.title")}</Box>
          <Box className="category-sub reveal d1">
            {t("col.sub", { total: money(totalSpent) })}
          </Box>
          <Stack className="cards-frame">
            {ranked.length !== 0 ? (
              ranked.map((c, index) => {
                // eng ko'p sarflaganga nisbatan foiz / percent of the top spender
                const share = Math.round((c.spent / topSpent) * 100);
                // juft boshiga o'rtacha (bo'lish) / average per pair (divide)
                const perPair = Math.round(c.spent / c.pairs);
                return (
                  <Stack
                    key={c.nick}
                    className={`card collector-card reveal d${index}${index === 0 ? " top-one" : ""}`}
                  >
                    <Stack className="collector-head">
                      <span className="collector-rank">
                        {index === 0 ? <EmojiEventsOutlinedIcon sx={{ fontSize: 18 }} /> : null}#{index + 1}
                      </span>
                    </Stack>
                    <div className="avatar" style={{ background: c.tone }}>
                      {c.image ? <img src={c.image} alt={c.nick} loading="lazy" /> : initials(c.nick)}
                    </div>
                    <span className="member-nickname">{c.nick}</span>
                    <Stack className="collector-badges">
                      {c.investor ? (
                        <span className="collector-badge investor">
                          <WorkspacePremiumOutlinedIcon sx={{ fontSize: 14 }} /> {t("col.investor")}
                        </span>
                      ) : null}
                      <span className="collector-badge">{t("col.collector")}</span>
                    </Stack>

                    <span className="collector-label">{t("col.spent")}</span>
                    <span className="collector-spent">{money(c.spent)}</span>
                    <div className="collector-bar" aria-hidden="true">
                      <span style={{ width: `${share}%` }} />
                    </div>

                    <Stack className="collector-stats">
                      <div>
                        <strong>{c.pairs}</strong>
                        <span>{t("col.pairs")}</span>
                      </div>
                      <div>
                        <strong>{money(perPair)}</strong>
                        <span>{t("col.avg")}</span>
                      </div>
                    </Stack>
                    <p className="collector-note">{loc(c.note)}</p>
                  </Stack>
                );
              })
            ) : (
              <Box className="no-data">No active users!</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
