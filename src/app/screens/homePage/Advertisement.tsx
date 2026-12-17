import { Box, Button, Container, Stack } from "@mui/material";
import { useHistory } from "react-router-dom";
import { imageUrl, products } from "../../../lib/data/products";
import { useI18n } from "../../../lib/i18n";

// Burak bu yerda video qo'ygan. Bizda video yo'q, shuning uchun aylanib turuvchi rasm lentasi.
// Burak shows a video here. We have none, so a looping photo strip instead.
const strip = products.filter((p) => p.category !== "FORMAL").slice(0, 8);

export default function Advertisement() {
  const { t, rich } = useI18n();
  const history = useHistory();

  return (
    <div className="ads-restaurant-frame">
      <Container>
        <Stack className="ads-inner">
          <Stack className="ads-text reveal">
            <span className="ads-kicker">{t("ads.kicker")}</span>
            <Box className="ads-title">
              {t("ads.line1")}
              <br />
              {rich("ads.line2", "price", <em>$150</em>)}
            </Box>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => history.push("/products")}
            >
              {t("ads.cta")}
            </Button>
          </Stack>
        </Stack>
      </Container>
      {/* Ikki marta takrorlanadi, uzluksiz aylanishi uchun / doubled for a seamless loop */}
      <div className="ads-strip" aria-hidden="true">
        <div className="ads-track">
          {[...strip, ...strip].map((p, i) => (
            <div className="ads-chip" key={i}>
              <img src={imageUrl(p.id)} alt="" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
