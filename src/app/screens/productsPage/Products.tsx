import React, { useMemo, useState } from "react";
import { Box, Button, Container, Menu, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import Badge from "@mui/material/Badge";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useHistory } from "react-router-dom";
import Swal from "sweetalert2";
import {
  CATEGORIES,
  SIZES,
  fullName,
  imageUrl,
  isNew,
  products,
} from "../../../lib/data/products";
import { Category, SortKey } from "../../../lib/types/product";
import { money } from "../../../lib/format";
import { useAppDispatch } from "../../hooks";
import { addItem } from "../../slices/basketSlice";
import { useI18n } from "../../../lib/i18n";

const PER_PAGE = 8; // har sahifada / per page

const BRANDS = ["Nike", "New Balance", "ASICS", "Lacoste", "Descente", "Everlast", "Slazenger"];

export default function Products() {
  const { t } = useI18n();
  const history = useHistory();
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState(""); // yozilayotgan / being typed
  const [query, setQuery] = useState(""); // qidirilgan / applied
  const [sort, setSort] = useState<SortKey>("new");
  const [category, setCategory] = useState<Category | "ALL">("ALL");
  const [page, setPage] = useState(1);

  // Tez qo'shish uchun o'lcham menyusi / size menu for quick add
  const [quickAnchor, setQuickAnchor] = useState<null | HTMLElement>(null);
  const [quickId, setQuickId] = useState<string | null>(null);

  // Filtr -> tartib / filter -> sort (useMemo: faqat kerak bo'lganda qayta hisoblaydi)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (category === "ALL" || p.category === category) &&
        (q === "" || fullName(p).toLowerCase().includes(q)),
    );
    if (sort === "new") list.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    if (sort === "price") list.sort((a, b) => a.price - b.price); // arzonidan / cheapest first
    if (sort === "views") list.sort((a, b) => b.views - a.views);
    return list;
  }, [query, sort, category]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const shown = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  /** HANDLERS **/
  const searchHandler = () => {
    setQuery(search);
    setPage(1);
  };
  const sortHandler = (key: SortKey) => {
    setSort(key);
    setPage(1);
  };
  const categoryHandler = (c: Category | "ALL") => {
    setCategory(c);
    setPage(1);
  };
  const pageHandler = (e: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 260, behavior: "smooth" });
  };
  const openQuick = (e: React.MouseEvent<HTMLElement>, id: string) => {
    e.stopPropagation(); // kartaga bosilmasin / don't open the card
    setQuickAnchor(e.currentTarget);
    setQuickId(id);
  };
  const quickAdd = (size: string) => {
    if (!quickId) return;
    dispatch(addItem({ productId: quickId, size }));
    setQuickAnchor(null);
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: t("prod.added", { size }),
      showConfirmButton: false,
      timer: 1400,
    });
  };

  return (
    <div className="products">
      <Container>
        <Stack flexDirection="column" alignItems="center">
          <Stack className="avatar-big-box">
            <Stack className="top-text">
              <p>Maison Sillage</p>
              <Stack
                className="single-search-big-box"
                component="form"
                onSubmit={(e: React.FormEvent) => {
                  e.preventDefault();
                  searchHandler();
                }}
              >
                <input
                  type="search"
                  className="single-search-input"
                  name="singleResearch"
                  placeholder={t("prod.searchPh")}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    if (e.target.value === "") {
                      setQuery("");
                      setPage(1);
                    }
                  }}
                />
                <Button
                  type="submit"
                  className="single-button-search"
                  variant="contained"
                  color="primary"
                  endIcon={<SearchIcon />}
                >
                  {t("prod.search")}
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <Stack className="dishes-filter-section">
            <Stack className="dishes-filter-box">
              {(["new", "price", "views"] as SortKey[]).map((key) => (
                <Button
                  key={key}
                  variant="contained"
                  color={sort === key ? "primary" : "secondary"}
                  className="order"
                  onClick={() => sortHandler(key)}
                >
                  {t(`prod.sort.${key}` as const)}
                </Button>
              ))}
            </Stack>
          </Stack>

          <Stack className="list-category-section">
            <Stack className="product-category">
              <div className="category-main">
                {(["ALL", ...CATEGORIES] as (Category | "ALL")[]).map((c) => (
                  <Button
                    key={c}
                    variant="contained"
                    color={category === c ? "primary" : "secondary"}
                    onClick={() => categoryHandler(c)}
                  >
                    {t(`prod.cat.${c}` as const)}
                  </Button>
                ))}
              </div>
            </Stack>

            <Stack className="product-wrapper">
              {shown.length !== 0 ? (
                shown.map((product, i) => (
                  <Stack
                    key={product.id}
                    className="product-card"
                    style={{ animationDelay: `${i * 45}ms` }}
                    onClick={() => history.push(`/products/${product.id}`)}
                  >
                    <Stack className="shoe-shot product-img">
                      <img src={imageUrl(product.id)} alt={fullName(product)} loading="lazy" />
                      <div className="product-sale">
                        {isNew(product) ? t("new.badge") : t(`prod.cat.${product.category}` as const)}
                      </div>
                      <Button
                        className="shop-btn"
                        aria-label={t("prod.quickAdd")}
                        onClick={(e) => openQuick(e, product.id)}
                      >
                        <ShoppingBagOutlinedIcon />
                      </Button>
                      <Button className="view-btn" tabIndex={-1}>
                        <Badge badgeContent={product.views} max={999} color="secondary">
                          <VisibilityOutlinedIcon />
                        </Badge>
                      </Button>
                    </Stack>
                    <Box className="product-desc">
                      <span className="product-brand">{product.brand}</span>
                      <span className="product-title">{product.name}</span>
                      <div className="product-price">{money(product.price)}</div>
                    </Box>
                  </Stack>
                ))
              ) : (
                <Box className="no-data">
                  {t("prod.noMatch", { q: query })}
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setSearch("");
                      setQuery("");
                      setCategory("ALL");
                    }}
                  >
                    {t("prod.reset")}
                  </Button>
                </Box>
              )}
            </Stack>
          </Stack>

          <Stack className="pagination-section">
            <Pagination
              count={pageCount}
              page={page}
              onChange={pageHandler}
              renderItem={(item) => (
                <PaginationItem
                  components={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
                  {...item}
                  color="secondary"
                />
              )}
            />
          </Stack>
        </Stack>
      </Container>

      <Menu
        anchorEl={quickAnchor}
        open={Boolean(quickAnchor)}
        onClose={() => setQuickAnchor(null)}
        PaperProps={{ className: "quick-size" }}
      >
        <div className="quick-size-title">{t("prod.pickSize")}</div>
        <div className="quick-size-grid">
          {SIZES.map((s) => (
            <button key={s} className="size-btn" onClick={() => quickAdd(s)}>
              {s}
            </button>
          ))}
        </div>
      </Menu>

      <div className="brands-logo">
        <Container className="family-brands">
          <Box className="category-title reveal">{t("prod.brands")}</Box>
          <Stack className="brand-list">
            {BRANDS.map((b, i) => (
              <Box
                key={b}
                className={`review-box reveal d${i % 4}`}
                onClick={() => {
                  setSearch(b);
                  setQuery(b);
                  setCategory("ALL");
                  setPage(1);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {b}
              </Box>
            ))}
          </Stack>
        </Container>
      </div>

      <div className="address">
        <Container>
          <Stack className="address-area">
            <Box className="title reveal">{t("prod.address")}</Box>
            <iframe
              title="Maison Sillage on the map"
              className="map-frame reveal"
              src="https://www.google.com/maps?q=Seongsu-dong%2C%20Seoul&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </Stack>
        </Container>
      </div>
    </div>
  );
}
