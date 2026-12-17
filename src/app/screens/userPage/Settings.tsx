import { ChangeEvent, useState } from "react";
import { Box } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import Button from "@mui/material/Button";
import Swal from "sweetalert2";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { updateMember } from "../../slices/memberSlice";
import { initials } from "../../../lib/format";
import { useI18n } from "../../../lib/i18n";

const MAX_IMAGE = 700 * 1024; // localStorage uchun kichik bo'lsin / keep it small for localStorage

export function Settings() {
  const { t } = useI18n();
  const member = useAppSelector((s) => s.member.member)!;
  const dispatch = useAppDispatch();

  // Forma maydonlari / form fields
  const [form, setForm] = useState({
    nick: member.nick,
    phone: member.phone,
    address: member.address,
    desc: member.desc,
  });
  const [image, setImage] = useState<string | null>(member.image);

  /** HANDLERS **/
  const changeHandler = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const imageHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      Swal.fire({ icon: "error", text: t("user.errType"), confirmButtonColor: "#232323" });
      return;
    }
    if (file.size > MAX_IMAGE) {
      Swal.fire({ icon: "error", text: t("user.errSize"), confirmButtonColor: "#232323" });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result));
    reader.readAsDataURL(file);
  };

  const saveHandler = () => {
    if (form.nick.trim().length < 3) {
      Swal.fire({ icon: "error", text: t("user.errNick"), confirmButtonColor: "#232323" });
      return;
    }
    dispatch(updateMember({ ...form, nick: form.nick.trim(), image }));
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: t("user.saved"),
      showConfirmButton: false,
      timer: 1400,
    });
  };

  return (
    <Box className="settings">
      <Box className="member-media-frame">
        {image ? (
          <img src={image} className="mb-image" alt="" />
        ) : (
          <div className="mb-image initials">{initials(form.nick || "?")}</div>
        )}
        <div className="media-change-box">
          <span>{t("user.upload")}</span>
          <p>{t("user.uploadHint")}</p>
          <div className="up-del-box">
            <Button component="label" variant="outlined" startIcon={<CloudUploadOutlinedIcon />}>
              {t("user.choose")}
              <input type="file" hidden accept="image/jpeg,image/png,image/webp" onChange={imageHandler} />
            </Button>
            {image ? (
              <Button onClick={() => setImage(null)} className="text-btn">
                {t("user.remove")}
              </Button>
            ) : null}
          </div>
        </div>
      </Box>
      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">{t("user.username")}</label>
          <input className="spec-input mb-nick" type="text" name="nick" value={form.nick} onChange={changeHandler} maxLength={20} />
        </div>
      </Box>
      <Box className="input-frame">
        <div className="short-input">
          <label className="spec-label">{t("user.phone")}</label>
          <input className="spec-input mb-phone" type="tel" name="phone" placeholder="010-0000-0000" value={form.phone} onChange={changeHandler} />
        </div>
        <div className="short-input">
          <label className="spec-label">{t("user.address")}</label>
          <input className="spec-input mb-address" type="text" name="address" placeholder={t("user.addressPh")} value={form.address} onChange={changeHandler} />
        </div>
      </Box>
      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">{t("user.desc")}</label>
          <textarea className="spec-textarea mb-description" name="desc" placeholder={t("user.descPh")} value={form.desc} onChange={changeHandler} />
        </div>
      </Box>
      <Box className="save-box">
        <Button variant="contained" color="primary" onClick={saveHandler}>
          {t("user.save")}
        </Button>
      </Box>
    </Box>
  );
}
