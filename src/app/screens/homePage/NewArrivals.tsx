import { Box, Container, Stack } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useHistory } from "react-router-dom";
import { fullName, imageUrl, products } from "../../../lib/data/products";
import { money } from "../../../lib/format";
import { useI18n } from "../../../lib/i18n";

// Eng yangi 4 tasi / the 4 newest
const list = products.slice().sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, 4);

export default function NewArrivals() {
  const { t } = useI18n();
  const history = useHistory();

  return (
    <div className="new-products-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title reveal">{t("new.title")}</Box>
          <Box className="category-sub reveal d1">{t("new.sub")}</Box>
          <Stack className="cards-frame">
            {list.length !== 0 ? (
              list.map((p, index) => (
                <Stack
                  key={p.id}
                  className={`card reveal d${index}`}
                  onClick={() => history.push(`/products/${p.id}`)}
                >
                  <div className="product-sale">{t("new.badge")}</div>
                  <div className="shoe-shot card-img">
                    <img src={imageUrl(p.id)} alt={fullName(p)} loading="lazy" />
                  </div>
                  <Stack className="product-detail">
                    <Stack className="info">
                      <span className="title">{fullName(p)}</span>
                      <span className="price">{money(p.price)}</span>
                    </Stack>
                    <span className="more">
                      {t("new.view")} <ArrowForwardIcon sx={{ fontSize: 16 }} />
                    </span>
                  </Stack>
                </Stack>
              ))
            ) : (
              <Box className="no-data">New products are not available!</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
