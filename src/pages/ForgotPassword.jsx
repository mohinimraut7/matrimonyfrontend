import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff } from "lucide-react";
import axiosInstance from "../services/axiosInstance";

const LABEL = "block text-[0.7rem] font-bold tracking-[0.07em] uppercase text-gray-500 mb-1.5";
const INPUT = "w-full px-3.5 py-2.5 rounded-xl text-[0.85rem] text-[#1c1917] outline-none transition-all duration-150 border-[1.5px] border-[#e5e0d8] bg-white focus:border-[#c2852a] focus:bg-[#fffdf9]";
const BUTTON = "w-full py-3 mt-2 rounded-xl border-none bg-[#1c1917] text-white text-[0.85rem] font-semibold tracking-wide cursor-pointer hover:opacity-80 hover:-translate-y-px transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed";

function PasswordField({ label, name, value, onChange }) {
  const [show, setShow] = useState(false);
  return (
    <div className="mb-4">
      <label htmlFor={name} className={LABEL}>{label}</label>
      <div className="relative">
        <input id={name} type={show ? "text" : "password"} name={name} value={value}
          onChange={onChange} required className={`${INPUT} pr-10`}
          autoComplete={name === "oldPassword" ? "current-password" : "new-password"} />
        <button type="button" onClick={() => setShow(s => !s)} tabIndex={-1}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#c2852a] transition-colors">
          {show ? <EyeOff size={18} strokeWidth={2} /> : <Eye size={18} strokeWidth={2} />}
        </button>
      </div>
    </div>
  );
}

export default function ForgotPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { state } = useLocation(); // Login page वरून { expired, userName }

  const [userName, setUserName] = useState(state?.userName || "");
  const [otpInfo, setOtpInfo] = useState(null); // { mobile, oldPasswordRequired, dummyOtp }
  const [form, setForm] = useState({ otp: "", oldPassword: "", newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const showError = (err) => setError(err.response?.data?.message || t("forgot.networkError"));

  const sendOtp = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await axiosInstance.post("/forgotPassword/sendOtp", { userName });
      setOtpInfo(res.data);
      setForm(f => ({ ...f, otp: "" }));
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otpInfo) return sendOtp();

    setError("");
    if (form.newPassword !== form.confirmPassword) {
      setError(t("forgot.mismatch"));
      return;
    }
    setLoading(true);
    try {
      await axiosInstance.post("/forgotPassword/reset", { userName, ...form });
      setDone(true);
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://imgs.search.brave.com/vLSQbXzsQDHKlZrbNiK9Br-QT69MoTtDh6yk8gMOJC0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/bGluYW5kamlyc2Eu/Y29tL3dwLWNvbnRlbnQvdXBsb2Fkcy8wMDA3LU1OLVBlbGljYW4tSGlsbC1TYW5nZWV0LVdlZGRpbmctUGhvdG9zLmpwZw')",
        }}
      >
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(28,25,23,0.72) 0%, rgba(60,35,10,0.55) 100%)" }}
        />
      </div>

      <div className="mt-20 relative z-10 min-h-screen flex items-center justify-center p-10">
        <div className="w-full max-w-[420px] bg-white rounded-[20px] border border-[#ede8e1] shadow-[0_24px_64px_rgba(0,0,0,0.18)] overflow-hidden">

          {/* Header */}
          <div className="bg-[#daccb8] px-8 pt-8 pb-7 text-center">
            <div className="inline-block text-[0.65rem] font-bold tracking-[0.12em] uppercase text-[#c2852a] bg-[rgba(194,133,42,0.15)] border border-[rgba(232,201,138,0.3)] px-3 py-[3px] rounded-full mb-3">
              {t("forgot.tag")}
            </div>
            <h2 className="text-[2rem] font-bold text-black tracking-tight leading-tight m-0 mb-1"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {t("forgot.title")}
              <span className="text-[#c2852a] italic"> {t("forgot.titleHighlight")}</span>
            </h2>
            <p className="text-[0.78rem] text-black/50 m-0">{t("forgot.subtitle")}</p>
          </div>

          <div className="h-px bg-[#ede8e1]" />

          <div className="px-8 pt-7 pb-8 bg-[#f9f7f4]">
            {done ? (
              <>
                <p className="text-green-700 text-[0.85rem] text-center mb-4 bg-green-50 border border-green-200 rounded-lg px-3 py-3">
                  {t("forgot.success")}
                </p>
                <button type="button" className={BUTTON} onClick={() => navigate("/login")}>
                  {t("forgot.backToLogin")} →
                </button>
              </>
            ) : (
              <form onSubmit={handleSubmit}>
                {state?.expired && (
                  <p className="text-[#8a5a12] text-[0.78rem] text-center mb-4 bg-[#fdf3e3] border border-[#e8c98a] rounded-lg px-3 py-2">
                    {t("forgot.expired")}
                  </p>
                )}

                {/* User ID */}
                <div className="mb-4">
                  <label htmlFor="userName" className={LABEL}>{t("forgot.userIdLabel")}</label>
                  <input id="userName" type="text" value={userName} required readOnly={!!otpInfo}
                    onChange={e => setUserName(e.target.value)}
                    placeholder={t("forgot.userIdPlaceholder")} className={INPUT} />
                </div>

                {otpInfo && (
                  <>
                    <p className="text-[0.78rem] text-gray-500 mb-4">
                      {t("forgot.otpSent", { mobile: otpInfo.mobile })}
                      {otpInfo.dummyOtp && (
                        <span className="block font-semibold text-[#c2852a]">
                          {t("forgot.dummyOtp", { otp: otpInfo.dummyOtp })}
                        </span>
                      )}
                    </p>

                    {/* OTP */}
                    <div className="mb-4">
                      <div className="flex justify-between">
                        <label htmlFor="otp" className={LABEL}>{t("forgot.otpLabel")}</label>
                        <button type="button" onClick={sendOtp} disabled={loading}
                          className="text-[#c2852a] text-[0.72rem] font-semibold cursor-pointer mb-1.5 hover:opacity-75 disabled:opacity-50">
                          {t("forgot.resend")}
                        </button>
                      </div>
                      <input id="otp" type="text" inputMode="numeric" autoComplete="one-time-code"
                        maxLength={6} value={form.otp} required
                        onChange={e => setForm({ ...form, otp: e.target.value.replace(/\D/g, "") })}
                        placeholder={t("forgot.otpPlaceholder")} className={INPUT} />
                    </div>

                    {otpInfo.oldPasswordRequired && (
                      <PasswordField label={t("forgot.oldPassword")} name="oldPassword"
                        value={form.oldPassword} onChange={handleChange} />
                    )}
                    <PasswordField label={t("forgot.newPassword")} name="newPassword"
                      value={form.newPassword} onChange={handleChange} />
                    <PasswordField label={t("forgot.confirmPassword")} name="confirmPassword"
                      value={form.confirmPassword} onChange={handleChange} />
                  </>
                )}

                {error && (
                  <p className="text-red-500 text-[0.78rem] text-center mb-3 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}

                {otpInfo ? (
                  <button type="submit" disabled={loading || form.otp.length < 6} className={BUTTON}>
                    {loading ? t("forgot.loading") : `${t("forgot.submitBtn")} →`}
                  </button>
                ) : (
                  <button type="submit" disabled={loading || !userName.trim()} className={BUTTON}>
                    {loading ? t("forgot.sending") : `${t("forgot.sendOtp")} →`}
                  </button>
                )}

                <p className="text-center mt-4 text-[0.8rem]">
                  <span className="text-[#c2852a] font-semibold cursor-pointer hover:opacity-75 transition-opacity"
                    onClick={() => navigate("/login")}>
                    {t("forgot.backToLogin")}
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
