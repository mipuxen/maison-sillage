import { Box, Container, Stack } from "@mui/material";
import Divider from "../../components/divider";

const stats = [
  { num: "15", text: "Models" },
  { num: "8", text: "Brands" },
  { num: "8", text: "Sizes" },
  { num: "500+", text: "Clients" },
];

export default function Statistics() {
  return (
    <div className="static-frame">
      <Container>
        <Stack className="info">
          {stats.map((s, i) => (
            // Har biridan keyin chiziq, oxirgisidan tashqari / a divider after each but the last
            <Stack key={s.text} direction="row" alignItems="center" className="static-item">
              <Stack className={`static-box reveal d${i}`}>
                <Box className="static-num">{s.num}</Box>
                <Box className="static-text">{s.text}</Box>
              </Stack>
              {i < stats.length - 1 ? (
                <span className="static-divider">
                  <Divider height="64" width="1" bg="#5a4f40" />
                </span>
              ) : null}
            </Stack>
          ))}
        </Stack>
      </Container>
    </div>
  );
}
