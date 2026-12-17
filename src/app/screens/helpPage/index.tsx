import React, { FormEvent, useState } from "react";
import { Box, Container, Stack, Tabs } from "@mui/material";
import Typography from "@mui/material/Typography";
import Tab from "@mui/material/Tab";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import Swal from "sweetalert2";
import "../../../css/help.css";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import { useI18n } from "../../../lib/i18n";

export default function HelpPage() {
  const { t, loc } = useI18n();
  const [value, setValue] = React.useState("1");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  /** HANDLERS **/
  const handleChange = (e: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  // Demo: hech narsa yuborilmaydi / demo: nothing is sent
  const submitHandler = (e: FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!form.name.trim() || !emailOk || form.message.trim().length < 5) {
      Swal.fire({
        icon: "warning",
        text: t("help.fill"),
        confirmButtonColor: "#232323",
      });
      return;
    }
    setForm({ name: "", email: "", message: "" });
    Swal.fire({
      icon: "success",
      title: t("help.thanks"),
      text: t("help.demo"),
      confirmButtonColor: "#232323",
    });
  };

  return (
    <div className="help-page">
      <Container className="help-container">
        <TabContext value={value}>
          <Box className="help-menu">
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs value={value} onChange={handleChange} aria-label="help tabs" className="table_list">
                <Tab label={t("help.terms")} value={"1"} />
                <Tab label={t("help.faq")} value={"2"} />
                <Tab label={t("help.contact")} value={"3"} />
              </Tabs>
            </Box>
          </Box>
          <Stack className="help-main-content">
            <TabPanel value={"1"}>
              <Stack className="rules-box">
                <Box className="rules-frame">
                  {terms.map((value, number) => (
                    <p key={number}>{loc(value)}</p>
                  ))}
                </Box>
              </Stack>
            </TabPanel>
            <TabPanel value={"2"}>
              <Stack className="accordion-menu">
                {faq.map((value, number) => (
                  <Accordion key={number} disableGutters elevation={0}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>{loc(value.question)}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>{loc(value.answer)}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Stack>
            </TabPanel>
            <TabPanel value={"3"}>
              <Stack className="admin-letter-box">
                <Stack className="admin-letter-container">
                  <Box className="admin-letter-frame">
                    <span>{t("help.contactTitle")}</span>
                    <p>{t("help.contactSub")}</p>
                  </Box>
                  <form onSubmit={submitHandler} className="admin-letter-frame" noValidate>
                    <div className="admin-input-box">
                      <label>{t("help.name")}</label>
                      <input type="text" name="name" placeholder={t("help.namePh")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div className="admin-input-box">
                      <label>{t("help.email")}</label>
                      <input type="email" name="email" placeholder={t("help.emailPh")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div className="admin-input-box">
                      <label>{t("help.message")}</label>
                      <textarea name="message" placeholder={t("help.messagePh")} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}></textarea>
                    </div>
                    <Box display="flex" justifyContent="flex-end" sx={{ mt: "24px" }}>
                      <Button type="submit" variant="contained" color="primary">
                        {t("help.send")}
                      </Button>
                    </Box>
                  </form>
                </Stack>
              </Stack>
            </TabPanel>
          </Stack>
        </TabContext>
      </Container>
    </div>
  );
}
