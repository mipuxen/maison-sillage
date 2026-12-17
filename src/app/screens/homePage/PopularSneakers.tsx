import { Box, Container, Stack } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useHistory } from "react-router-dom";
import { fullName, imageUrl, products } from "../../../lib/data/products";
import { useI18n } from "../../../lib/i18n";

// Eng ko'p ko'rilgan 4 tasi / the 4 most viewed
const list = products.slice().sort((a, b) => b.views - a.views).slice(0, 4);

export default function PopularSneakers() {
  const { t, loc } = useI18n();
  const history = useHistory();

  return (
    <div className="popular-dishes-frame">
      <Container>
        <Stack className="popular-section">
          <Box className="category-title reveal">{t("popular.title")}</Box>
          <Box className="category-sub reveal d1">{t("popular.sub")}</Box>
          <Stack className="cards-frame">
            {list.length !== 0 ? (
              list.map((p, index) => (
                <Stack
                  key={p.id}
                  className={`card reveal d${index}`}
                  onClick={() => history.push(`/products/${p.id}`)}
                >
                  <div className="shoe-shot card-img">
                    <img src={imageUrl(p.id)} alt={fullName(p)} loading="lazy" />
                    <span className="card-rank">0{index + 1}</span>
                  </div>
                  <Stack className="card-body">
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <span className="card-name">{fullName(p)}</span>
                      <span className="card-views">
                        {p.views}
                        <VisibilityOutlinedIcon sx={{ fontSize: 18, ml: "5px" }} />
                      </span>
                    </Stack>
                    <span className="card-desc">{loc(p.desc)}</span>
                  </Stack>
                </Stack>
              ))
            ) : (
              <Box className="no-data">Popular products are not available!</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
