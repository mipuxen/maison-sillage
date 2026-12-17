import { Box, Button } from "@mui/material";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { useHistory } from "react-router-dom";

export default function EmptyOrders({ text }: { text: string }) {
  const history = useHistory();
  return (
    <Box className="empty-orders">
      <Inventory2OutlinedIcon />
      <p>{text}</p>
      <Button variant="outlined" onClick={() => history.push("/products")}>
        Go to products
      </Button>
    </Box>
  );
}
