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

export default function HelpPage() {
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
        text: "Please fill your name, a valid email and a short message.",
        confirmButtonColor: "#232323",
      });
      return;
    }
    setForm({ name: "", email: "", message: "" });
    Swal.fire({
      icon: "success",
      title: "Thanks!",
      text: "This is a demo, so nothing was sent.",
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
                <Tab label="TERMS" value={"1"} />
                <Tab label="FAQ" value={"2"} />
                <Tab label="CONTACT" value={"3"} />
              </Tabs>
            </Box>
          </Box>
          <Stack className="help-main-content">
            <TabPanel value={"1"}>
              <Stack className="rules-box">
                <Box className="rules-frame">
                  {terms.map((value, number) => (
                    <p key={number}>{value}</p>
                  ))}
                </Box>
              </Stack>
            </TabPanel>
            <TabPanel value={"2"}>
              <Stack className="accordion-menu">
                {faq.map((value, number) => (
                  <Accordion key={number} disableGutters elevation={0}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>{value.question}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>{value.answer}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Stack>
            </TabPanel>
            <TabPanel value={"3"}>
              <Stack className="admin-letter-box">
                <Stack className="admin-letter-container">
                  <Box className="admin-letter-frame">
                    <span>Contact us!</span>
                    <p>Fill out the form below to send a message.</p>
                  </Box>
                  <form onSubmit={submitHandler} className="admin-letter-frame" noValidate>
                    <div className="admin-input-box">
                      <label>Your name</label>
                      <input type="text" name="name" placeholder="Type your name here" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div className="admin-input-box">
                      <label>Your email</label>
                      <input type="email" name="email" placeholder="Type your email here" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div className="admin-input-box">
                      <label>Message</label>
                      <textarea name="message" placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}></textarea>
                    </div>
                    <Box display="flex" justifyContent="flex-end" sx={{ mt: "24px" }}>
                      <Button type="submit" variant="contained" color="primary">
                        Send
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
