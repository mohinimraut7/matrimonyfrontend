import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axiosInstance from "../services/axiosInstance";
import { useProfile } from "../context/ProfileContext";

const BUTTON = "w-full py-3 mt-2 rounded-xl border-none bg-[#1c1917] text-white text-[0.85rem] font-semibold tracking-wide cursor-pointer hover:opacity-80 hover:-translate-y-px transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed";

const authHeader = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });

// 🆕 सध्या DUMMY payment — Razorpay checkout pay() मध्ये जोडायचा
export default function Payment() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { refetchProfile } = useProfile();

  const [plans, setPlans] = useState([]);           // [{ id: "monthly" | "yearly", amount }]
  const [expired, setExpired] = useState(false);
  const [selected, setSelected] = useState("monthly");
  const [result, setResult] = useState(null); // { paymentId, plan, expiresAt } किंवा { alreadyPaid: true, ... }
  const [order, setOrder] = useState(null);   // dummy checkout popup साठी
  const [method, setMethod] = useState("upi"); // upi | card | netbanking (फक्त दिसण्यासाठी)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const started = useRef(false);

  const showError = (err) => setError(err.response?.data?.message || t("payment.networkError"));

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    axiosInstance.get("/payment/plans", authHeader())
      .then(({ data }) => {
        if (data.alreadyPaid) { setResult(data); return; }
        setPlans(data.plans);
        setExpired(!!data.expiresAt);
      })
      .catch(showError)
      .finally(() => setLoading(false));
  }, []);

  // Pay → order तयार → checkout popup
  const pay = async () => {
    setError("");
    setLoading(true);
    try {
      const { data } = await axiosInstance.post("/payment/createOrder", { plan: selected }, authHeader());
      if (data.alreadyPaid) { setResult(data); return; }

      // RAZORPAY: dummy popup ऐवजी इथे खरा Razorpay checkout उघडा (new window.Razorpay(...).open())
      setOrder(data.order);
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  };

  const cancelCheckout = () => {
    setOrder(null);
    setError(t("payment.cancelled"));
  };

  // RAZORPAY: हेच checkout च्या handler(response) मध्ये वापरा
  const verifyPayment = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.post("/payment/verify", { razorpay_order_id: order.id }, authHeader());
      setResult(res.data);
      setOrder(null);
      refetchProfile();
    } catch (err) {
      setOrder(null);
      showError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* 🆕 Razorpay checkout — DUMMY (खरी card / UPI माहिती घेत नाही) */}
      {order && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/50">
          <div role="dialog" aria-modal="true" className="w-full max-w-[380px] bg-white rounded-[20px] border border-[#ede8e1] shadow-[0_24px_64px_rgba(0,0,0,0.18)] overflow-hidden">
            <div className="bg-[#1c1917] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-[0.9rem] font-semibold m-0">{t("payment.checkoutTitle")}</p>
                <p className="text-[0.72rem] text-white/60 m-0">{t(`payment.${selected}`)}</p>
              </div>
              <p className="text-[1.3rem] font-bold m-0">₹{(order.amount / 100).toLocaleString("en-IN")}</p>
            </div>
            <div className="px-6 py-5">
              <p className="text-[#8a5a12] text-[0.75rem] text-center mb-4 bg-[#fdf3e3] border border-[#e8c98a] rounded-lg px-3 py-2">{t("payment.demo")}</p>
              {["upi", "card", "netbanking"].map(m => (
                <label key={m} className={`flex items-center gap-3 px-4 py-3 mb-2 rounded-xl border-[1.5px] text-[0.85rem] font-semibold cursor-pointer ${
                  method === m ? "border-[#c2852a] bg-[#fdf3e3] text-[#c2852a]" : "border-[#e5e0d8] text-gray-500"
                }`}>
                  <input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} className="accent-[#c2852a]" />
                  {t(`payment.${m}`)}
                </label>
              ))}
              <p className="text-[0.7rem] text-gray-400 text-center mt-3 mb-1 break-all">{t("payment.orderId")}: {order.id}</p>
              <button type="button" className={BUTTON} disabled={loading} onClick={verifyPayment}>
                {loading ? t("payment.loading") : `${t("payment.demoPayBtn")} →`}
              </button>
              <p className="text-center mt-3 mb-0">
                <button type="button" disabled={loading} onClick={cancelCheckout} className="text-gray-400 text-[0.8rem] font-semibold cursor-pointer hover:opacity-75">
                  {t("payment.cancel")}
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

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
              {t("payment.tag")}
            </div>
            <h2 className="text-[2rem] font-bold text-black tracking-tight leading-tight m-0 mb-1"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {t("payment.title")}
              <span className="text-[#c2852a] italic"> {t("payment.titleHighlight")}</span>
            </h2>
            <p className="text-[0.78rem] text-black/50 m-0">{t("payment.subtitle")}</p>
          </div>

          <div className="h-px bg-[#ede8e1]" />

          <div className="px-8 pt-7 pb-8 bg-[#f9f7f4]">
            {error && (
              <p className="text-red-500 text-[0.78rem] text-center mb-3 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            {result ? (
              <>
                <div className="text-green-700 text-[0.85rem] text-center mb-4 bg-green-50 border border-green-200 rounded-lg px-3 py-3">
                  <p className="font-semibold m-0">{result.alreadyPaid ? t("payment.alreadyPaid") : t("payment.success")}</p>
                  {result.plan && result.expiresAt && (
                    <p className="text-[0.78rem] m-0 mt-1">
                      {t(`payment.${result.plan}`)} · {t("payment.validTill")}: {new Date(result.expiresAt).toLocaleDateString(i18n.language === "mr" ? "mr-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  )}
                  {result.paymentId && (
                    <p className="text-[0.75rem] m-0 mt-1 break-all">{t("payment.paymentId")}: {result.paymentId}</p>
                  )}
                </div>
                <button type="button" className={BUTTON} onClick={() => navigate("/profile")}>
                  {t("payment.goProfile")} →
                </button>
              </>
            ) : (
              <>
                {expired && (
                  <p className="text-red-500 text-[0.78rem] text-center mb-4 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {t("payment.expired")}
                  </p>
                )}
                {plans.length > 0 && (
                  <>
                    <p className="text-[0.7rem] font-bold tracking-[0.07em] uppercase text-gray-500 m-0 mb-2">{t("payment.choosePlan")}</p>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {plans.map(p => (
                        <button key={p.id} type="button" disabled={loading} aria-pressed={selected === p.id}
                          onClick={() => setSelected(p.id)}
                          className={`rounded-xl border-[1.5px] px-3 py-4 text-center cursor-pointer transition-all duration-150 ${
                            selected === p.id ? "border-[#c2852a] bg-[#fdf3e3]" : "border-[#e5e0d8] bg-white"
                          }`}>
                          <span className={`block text-[0.8rem] font-semibold mb-1 ${selected === p.id ? "text-[#c2852a]" : "text-gray-500"}`}>{t(`payment.${p.id}`)}</span>
                          <span className="block text-[1.5rem] font-bold text-[#1c1917]">₹{(p.amount / 100).toLocaleString("en-IN")}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
                <p className="text-[#8a5a12] text-[0.78rem] text-center mb-3">{t("payment.demo")}</p>
                <button type="button" className={BUTTON} disabled={loading || !plans.length} onClick={pay}>
                  {loading ? t("payment.loading") : `${t("payment.payBtn")} →`}
                </button>
                <p className="text-center mt-4 text-[0.8rem]">
                  <span className="text-[#c2852a] font-semibold cursor-pointer hover:opacity-75 transition-opacity"
                    onClick={() => navigate("/profile")}>
                    {t("payment.later")}
                  </span>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
