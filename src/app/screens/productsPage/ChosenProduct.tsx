import { useState } from "react";
import { Container, Stack, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react"; // @ts-ignore
import { FreeMode, Navigation, Thumbs } from "swiper";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import { Link, useHistory, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Divider from "../../components/divider";
import SizePicker from "./SizePicker";
import { fullName, imageUrl, productById, products } from "../../../lib/data/products";
import { money } from "../../../lib/format";
import { useAppDispatch } from "../../hooks";
import { addItem } from "../../slices/basketSlice";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { useI18n } from "../../../lib/i18n";

// productId o'zgarganda holat (o'lcham, rasm) yangidan boshlansin uchun key ishlatiladi.
// A key resets the state (size, slider) when productId changes.
export default function ChosenProduct() {
  const { productId } = useParams<{ productId: string }>();
  return <ChosenProductView key={productId} productId={productId} />;
}

function ChosenProductView({ productId }: { productId: string }) {
  const { t, loc } = useI18n();
  const product = productById[productId];
  const history = useHistory();
  const dispatch = useAppDispatch();
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [size, setSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);

  // Mahsulot topilmasa / product not found
  if (!product) {
    return (
      <Container>
        <Box className="no-data" sx={{ minHeight: 400 }}>
          {t("chosen.notFound")}
          <Button variant="contained" onClick={() => history.push("/products")}>
            {t("chosen.back")}
          </Button>
        </Box>
      </Container>
    );
  }

  const photos = Array.from({ length: product.images }, (_, i) => imageUrl(product.id, i + 1));
  // Shu toifadan boshqalari / others from the same category
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  /** HANDLERS **/
  const addHandler = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    dispatch(addItem({ productId: product.id, size }));
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: t("chosen.added", { name: fullName(product), size }),
      showConfirmButton: false,
      timer: 1600,
    });
  };

  return (
    <div className="chosen-product">
      <Container>
        <Link to="/products" className="back-link">
          <ArrowBackIcon sx={{ fontSize: 18 }} /> {t("chosen.all")}
        </Link>
      </Container>
      <Container className="product-container">
        <Stack className="chosen-product-slider">
          <Swiper
            key={product.id}
            loop={photos.length > 1}
            spaceBetween={10}
            navigation={photos.length > 1}
            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="swiper-area"
          >
            {photos.map((src, index) => (
              <SwiperSlide key={index}>
                <div className="shoe-shot slider-shot">
                  <img className="slider-image" src={src} alt={`${fullName(product)} ${index + 1}`} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {photos.length > 1 ? (
            <Swiper
              key={`${product.id}-thumbs`}
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={Math.min(5, photos.length)}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className="swiper-thumbs"
            >
              {photos.map((src, index) => (
                <SwiperSlide key={index}>
                  <div className="shoe-shot thumb-shot">
                    <img src={src} alt="" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : null}
        </Stack>

        <Stack className="chosen-product-info">
          <Box className="info-box">
            <span className="resto-name">{product.brand}</span>
            <strong className="product-name">{product.name}</strong>
            <span className="product-color">{loc(product.color)}</span>
            <Box className="rating-box">
              <Rating name="read-only" value={4.5} precision={0.5} readOnly size="small" />
              <div className="product-view">
                <VisibilityOutlinedIcon sx={{ mr: "6px", fontSize: 18 }} />
                <span>{product.views}</span>
              </div>
            </Box>
            <p className="product-desc">{loc(product.desc)}</p>
            <ul className="product-materials">
              {loc(product.materials).map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>

            <div className={sizeError && !size ? "size-label error" : "size-label"}>
              {sizeError && !size ? t("chosen.sizeError") : t("chosen.size")}
            </div>
            <SizePicker
              value={size}
              onChange={(s) => {
                setSize(s);
                setSizeError(false);
              }}
            />

            <Divider height="1" width="100%" bg="#ebe6de" />
            <div className="product-price">
              <span>{t("chosen.price")}</span>
              <span>{money(product.price)}</span>
            </div>
            <div className="button-box">
              <Button variant="contained" color="primary" onClick={addHandler}>
                {t("chosen.add")}
              </Button>
            </div>
          </Box>
        </Stack>
      </Container>

      {related.length !== 0 ? (
        <Container className="related">
          <Box className="category-title reveal">{t("chosen.like")}</Box>
          <Stack className="related-list">
            {related.map((p) => (
              <Link key={p.id} to={`/products/${p.id}`} className="related-card">
                <div className="shoe-shot">
                  <img src={imageUrl(p.id)} alt={fullName(p)} loading="lazy" />
                </div>
                <span className="related-name">{fullName(p)}</span>
                <span className="related-price">{money(p.price)}</span>
              </Link>
            ))}
          </Stack>
        </Container>
      ) : null}
    </div>
  );
}
