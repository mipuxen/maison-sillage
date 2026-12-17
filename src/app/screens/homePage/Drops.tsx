import { Box, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react"; // @ts-ignore
import SwiperCore, { Autoplay, Navigation, Pagination } from "swiper";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { plans } from "../../../lib/data/plans";
import "swiper/css";
import { useI18n } from "../../../lib/i18n";

SwiperCore.use([Autoplay, Navigation, Pagination]);

// Burak'dagi "Events" / Burak's "Events"
export default function Drops() {
  const { t, loc } = useI18n();
  return (
    <div className="events-frame">
      <Stack className="events-main">
        <Box className="events-text">
          <span className="category-title reveal">{t("drops.title")}</span>
        </Box>

        <Swiper
          className="events-info swiper-wrapper"
          slidesPerView={"auto"}
          centeredSlides={true}
          spaceBetween={30}
          loop={true}
          loopedSlides={plans.length}
          speed={700}
          navigation={{ nextEl: ".drops-next", prevEl: ".drops-prev" }}
          pagination={{ el: ".drops-pagination", clickable: true }}
          autoplay={{ delay: 3500, disableOnInteraction: true }}
        >
          {plans.map((value, number) => (
            <SwiperSlide key={number} className="events-info-frame">
              <div className="shoe-shot events-img">
                <img src={value.img} alt="" />
              </div>
              <Box className="events-desc">
                <div className="event-title-speaker">
                  <strong>{loc(value.title)}</strong>
                  <div className="event-organizator">
                    <CampaignOutlinedIcon sx={{ fontSize: 18 }} />
                    <p className="spec-text-author">{value.author}</p>
                  </div>
                </div>
                <p className="text-desc">{loc(value.desc)}</p>
                <div className="bott-info">
                  <div className="bott-info-main">
                    <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
                    {loc(value.date)}
                  </div>
                  <div className="bott-info-main">
                    <PlaceOutlinedIcon sx={{ fontSize: 16 }} />
                    {loc(value.location)}
                  </div>
                </div>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
        <Box className="prev-next-frame">
          <button className="round-btn drops-prev" aria-label="Previous">
            <ArrowBackIosNewIcon sx={{ fontSize: 14 }} />
          </button>
          <div className="dot-frame-pagination drops-pagination"></div>
          <button className="round-btn drops-next" aria-label="Next">
            <ArrowForwardIosIcon sx={{ fontSize: 14 }} />
          </button>
        </Box>
      </Stack>
    </div>
  );
}
