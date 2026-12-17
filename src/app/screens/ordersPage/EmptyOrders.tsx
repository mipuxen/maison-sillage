import { Box, Button } from "@mui/material";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { useHistory } from "react-router-dom";
import { useI18n } from "../../../lib/i18n";

export default function EmptyOrders({ text }: { text: string }) {
  const { t } = useI18n();
  const history = useHistory();
  return (
    <Box className="empty-orders">
      <Inventory2OutlinedIcon />
      <p>{text}</p>
      <Button variant="outlined" onClick={() => history.push("/products")}>
        {t("ord.goProducts")}
      </Button>
    </Box>
  );
}
