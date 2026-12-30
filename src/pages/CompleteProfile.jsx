// import { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { useProfile } from "../context/ProfileContext";
// import { useTranslation } from "react-i18next";
// import { locationData } from "../data/locationData";



// /* ─── constants ──────────────────────────────────────────────── */
// const ACCENT  = "#c2852a";
// const DARK    = "#1c1917";
// const BORDER  = "#ece8e1";
// const MUTED   = "#9a8c7a";

// const STEPS = (t) => [
//   { id: 1, label: t("cp.steps.basic"),     icon: "👤" },
//   { id: 2, label: t("cp.steps.personal"),  icon: "🏠" },
//   { id: 3, label: t("cp.steps.family"),    icon: "👨‍👩‍👧" },
//   { id: 4, label: t("cp.steps.education"), icon: "🎓" },
//   { id: 5, label: t("cp.steps.partner"),   icon: "💑" },
//   { id: 6, label: t("cp.steps.photos"),    icon: "📸" },
// ];

// /* ─── small shared primitives ────────────────────────────────── */
// function Label({ children, required }) {
//   return (
//     <label className="block text-[0.68rem] font-bold tracking-[0.1em] uppercase text-[#9a8c7a] mb-1.5">
//       {children}{required && <span className="text-[#c2852a] ml-0.5">*</span>}
//     </label>
//   );
// }

// function Input({ label, required, type = "text", placeholder, value, onChange, ...rest }) {
//   const [focus, setFocus] = useState(false);
//   return (
//     <div className="mb-4">
//       {label && <Label required={required}>{label}</Label>}
//       <input
//         type={type}
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         onFocus={() => setFocus(true)}
//         onBlur={() => setFocus(false)}
//         style={{
//           width: "100%", padding: "9px 13px",
//           border: `1.5px solid ${focus ? ACCENT : BORDER}`,
//           borderRadius: 9, fontFamily: "'Inter', sans-serif",
//           fontSize: "0.83rem", color: DARK,
//           outline: "none", transition: "border-color 0.18s",
//           background: "white",
//         }}
//         {...rest}
//       />
//     </div>
//   );
// }

// function Select({ label, required, value, onChange, options = [], placeholder, disabled }) {
//   const [focus, setFocus] = useState(false);

//   // Guard: if options is not an array (t() returned a key string), treat as empty
//   const safeOptions = Array.isArray(options) ? options : [];

//   const normalised = safeOptions.map(o =>
//     typeof o === "string" ? { value: o, label: o } : o
//   );

//   return (
//     <div className="mb-4">
//       {label && <Label required={required}>{label}</Label>}
//       <select
//         value={value}
//         onChange={onChange}
//         onFocus={() => setFocus(true)}
//         onBlur={() => setFocus(false)}
//         disabled={disabled}
//         style={{
//           width: "100%", padding: "9px 13px",
//           border: `1.5px solid ${focus ? ACCENT : BORDER}`,
//           borderRadius: 9, fontFamily: "'Inter', sans-serif",
//           fontSize: "0.83rem", color: value ? DARK : MUTED,
//           outline: "none", cursor: disabled ? "not-allowed" : "pointer",
//           opacity: disabled ? 0.5 : 1,
//           transition: "border-color 0.18s", appearance: "none",
//           backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%239a8c7a'/%3E%3C/svg%3E")`,
//           backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
//           paddingRight: 30, background: "white",
//         }}
//       >
//         <option value="">{placeholder || "Select…"}</option>
//       {normalised.map(({ value: val, label: lbl, disabled: optDisabled }) => (
//         <option key={val} value={val} disabled={optDisabled}>
//           {lbl}
//         </option>
//       ))}
//       </select>
//     </div>
//   );
// }

// function Textarea({ label, required, placeholder, value, onChange, rows = 3 }) {
//   const [focus, setFocus] = useState(false);
//   return (
//     <div className="mb-4">
//       {label && <Label required={required}>{label}</Label>}
//       <textarea
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         rows={rows}
//         onFocus={() => setFocus(true)}
//         onBlur={() => setFocus(false)}
//         style={{
//           width: "100%", padding: "9px 13px",
//           border: `1.5px solid ${focus ? ACCENT : BORDER}`,
//           borderRadius: 9, fontFamily: "'Inter', sans-serif",
//           fontSize: "0.83rem", color: DARK,
//           outline: "none", transition: "border-color 0.18s",
//           resize: "vertical", background: "white",
//         }}
//       />
//     </div>
//   );
// }

// function Chips({ label, options, selected, onToggle }) {
//   // Guard: if t() returned a key string instead of array, treat as empty
//   const safeOptions = Array.isArray(options) ? options : [];
//   const safeSelected = Array.isArray(selected) ? selected : [];

//   return (
//     <div className="mb-4">
//       {label && <Label>{label}</Label>}
//       <div className="flex flex-wrap gap-2">
//         {safeOptions.map(o => {
//           const active = safeSelected.includes(o);
//           return (
//             <button
//               key={o}
//               type="button"
//               onClick={() => onToggle(o)}
//               className="text-[0.78rem] px-3 py-1.5 rounded-full border transition-all duration-150 cursor-pointer"
//               style={{
//                 background:   active ? ACCENT : "white",
//                 color:        active ? "white" : MUTED,
//                 borderColor:  active ? ACCENT  : BORDER,
//                 fontFamily:   "'Inter', sans-serif",
//               }}
//             >
//               {o}
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// /* ─── step forms ─────────────────────────────────────────────── */

// // ── HeightPicker ───────────────────────────────────────────────────────
// function HeightPicker({ value, onChange, label, minValue }) {
//   const feet   = value ? value.split("-")[0] : "";
//   const inches = value ? value.split("-")[1] : "";

//   const minFt  = minValue ? Number(minValue.split("-")[0]) : null;
//   const minIn  = minValue ? Number(minValue.split("-")[1]) : null;

//   // ── Auto-clear if current value is now invalid due to minValue change ──
//   useEffect(() => {
//     if (!minValue || !value) return;
//     const [curFt, curIn] = value.split("-").map(Number);
//     // If same feet and inches <= min inches → clear
//     if (curFt === minFt && curIn <= minIn) {
//       onChange("");
//     }
//     // If feet < min feet → clear
//     if (curFt < minFt) {
//       onChange("");
//     }
//   }, [minValue]);

//   return (
//     <div className="mb-4">
//       {label && <Label>{label}</Label>}
//       <div style={{ display: "flex", gap: 8 }}>
//         <select
//           value={feet}
//           onChange={e => onChange(e.target.value ? `${e.target.value}-${inches || "0"}` : "")}
//           style={{
//             flex: 1, padding: "9px 13px",
//             border: "1.5px solid #ece8e1",
//             borderRadius: 9, fontFamily: "'Inter', sans-serif",
//             fontSize: "0.83rem", color: feet ? "#1c1917" : "#9a8c7a",
//             outline: "none", cursor: "pointer",
//             appearance: "none", background: "white",
//             backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%239a8c7a'/%3E%3C/svg%3E")`,
//             backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
//             paddingRight: 30,
//           }}
//           onFocus={e => e.target.style.borderColor = "#c2852a"}
//           onBlur={e => e.target.style.borderColor = "#ece8e1"}
//         >
//           <option value="">ft</option>
//           {[4,5,6,7].map(f => (
//             <option key={f} value={f} disabled={minFt !== null && f < minFt}>
//               {f} ft
//             </option>
//           ))}
//         </select>

//         <select
//           value={inches}
//           onChange={e => onChange(`${feet || "5"}-${e.target.value}`)}
//           disabled={!feet}
//           style={{
//             flex: 1, padding: "9px 13px",
//             border: "1.5px solid #ece8e1",
//             borderRadius: 9, fontFamily: "'Inter', sans-serif",
//             fontSize: "0.83rem", color: inches !== "" ? "#1c1917" : "#9a8c7a",
//             outline: "none", cursor: feet ? "pointer" : "not-allowed",
//             opacity: feet ? 1 : 0.5,
//             appearance: "none", background: "white",
//             backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%239a8c7a'/%3E%3C/svg%3E")`,
//             backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
//             paddingRight: 30,
//           }}
//           onFocus={e => e.target.style.borderColor = "#c2852a"}
//           onBlur={e => e.target.style.borderColor = "#ece8e1"}
//         >
//           <option value="">in</option>
//           {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
//             <option
//               key={i}
//               value={i}
//               disabled={minFt !== null && Number(feet) === minFt && i <= minIn}
//             >
//               {i} in
//             </option>
//           ))}
//         </select>
//       </div>
//     </div>
//   );
// }

// // ── Step1 ──────────────────────────────────────────────────────────────
// function Step1({ d, set, t }) {
//   const genderOptions = t("cp.options.gender", {
//     returnObjects: true,
//   });

//   const maritalOptions = t("cp.options.maritalStatus", {
//     returnObjects: true,
//   });

//   const complexionOptions = t("cp.options.complexion", {
//     returnObjects: true,
//   });

//   return (
//     <div>
//       {/* First Name + Last Name */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Input
//           label={t("cp.s1.firstName")}
//           required
//           placeholder={t("cp.s1.firstNamePh")}
//           value={d.firstName}
//           onChange={(e) => set("firstName", e.target.value)}
//         />

//         <Input
//           label={t("cp.s1.lastName")}
//           required
//           placeholder={t("cp.s1.lastNamePh")}
//           value={d.lastName}
//           onChange={(e) => set("lastName", e.target.value)}
//         />
//       </div>

//       {/* DOB + Gender */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Input
//           label={t("cp.s1.dob")}
//           required
//           type="date"
//           value={d.dob}
//           onChange={(e) => set("dob", e.target.value)}
//         />

//         <Select
//           label={t("cp.s1.gender")}
//           required
//           value={d.gender}
//           onChange={(e) => set("gender", e.target.value)}
//           options={genderOptions}
//         />
//       </div>

//       {/* Marital Status + Complexion */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Select
//           label={t("cp.s1.maritalStatus")}
//           required
//           value={d.maritalStatus}
//           onChange={(e) => set("maritalStatus", e.target.value)}
//           options={maritalOptions}
//         />

//         <Select
//           label={t("cp.s1.complexion")}
//           value={d.complexion}
//           onChange={(e) => set("complexion", e.target.value)}
//           options={complexionOptions}
//         />
//       </div>

//       {/* Height + Weight */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 items-end">
//         <HeightPicker
//           label={t("cp.s1.height")}
//           value={d.height}
//           onChange={(val) => set("height", val)}
//         />

//         <div className="mb-4">
//           <Label>{t("cp.s1.weight")}</Label>

//           <div style={{ position: "relative" }}>
//             <input
//               placeholder="80"
//               value={d.weight}
//               onChange={(e) => set("weight", e.target.value)}
//               style={{
//                 width: "100%",
//                 padding: "9px 40px 9px 13px",
//                 border: "1.5px solid #ece8e1",
//                 borderRadius: 9,
//                 fontFamily: "'Inter', sans-serif",
//                 fontSize: "0.83rem",
//                 color: "#1c1917",
//                 outline: "none",
//                 background: "white",
//                 boxSizing: "border-box",
//               }}
//               onFocus={(e) => (e.target.style.borderColor = "#c2852a")}
//               onBlur={(e) => (e.target.style.borderColor = "#ece8e1")}
//             />

//             <span
//               style={{
//                 position: "absolute",
//                 right: 13,
//                 top: "50%",
//                 transform: "translateY(-50%)",
//                 fontSize: "0.78rem",
//                 color: "#9a8c7a",
//                 pointerEvents: "none",
//               }}
//             >
//               kg
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Number */}
//       <Input
//         label={t("cp.s1.mobile")}
//         required
//         type="tel"
//         placeholder={t("cp.s1.mobilePh")}
//         value={d.mobile}
//         onChange={(e) => {
//           const value = e.target.value.replace(/\D/g, "").slice(0, 10);
//           set("mobile", value);
//         }}
//       />
//     </div>
//   );
// }

// function Step2({ d, set, t }) {
//   const indiaData = locationData.India;

//   const stateList = indiaData.states || [];

//   const districtList =
//     indiaData.districts?.[d.currentState] || [];

//   const talukaList =
//     indiaData.talukas?.[d.district] || [];

//   const stateOptions = stateList.map((item) => ({
//     value: item,
//     label: t(`locationLabels.${item}`, item),
//   }));

//   const districtOptions = districtList.map((item) => ({
//     value: item,
//     label: t(`locationLabels.${item}`, item),
//   }));

//   const talukaOptions = talukaList.map((item) => ({
//     value: item,
//     label: t(`locationLabels.${item}`, item),
//   }));

//   const casteOptions =
//   t("cp.options.caste", {
//     returnObjects: true,
//   }) || [];

//   return (
//     <div className="space-y-5">

//       {/* State + District */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Select
//           label={t("cp.s2.currentState")}
//           value={d.currentState}
//           onChange={(e) => {
//             set("currentState", e.target.value);
//             set("district", "");
//             set("taluka", "");
//           }}
//           options={stateOptions}
//         />

//         <Select
//           label={t("cp.s2.district")}
//           value={d.district}
//           onChange={(e) => {
//             set("district", e.target.value);
//             set("taluka", "");
//           }}
//           options={districtOptions}
//           disabled={!d.currentState}
//         />
//       </div>

//       {/* Taluka + Current City */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Select
//           label={t("cp.s2.taluka")}
//           value={d.taluka}
//           onChange={(e) => set("taluka", e.target.value)}
//           options={talukaOptions}
//           disabled={!d.district}
//         />

//         <Input
//           label={t("cp.s2.currentCity")}
//           value={d.currentCity}
//           onChange={(e) => set("currentCity", e.target.value)}
//           placeholder={t("cp.s2.currentCityPh")}
//         />
//       </div>

//       {/* Birth City + Birth Time */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Input
//           label={t("cp.s2.birthCity")}
//           value={d.birthCity}
//           onChange={(e) => set("birthCity", e.target.value)}
//           placeholder={t("cp.s2.birthCityPh")}
//         />

//         <Input
//           type="time"
//           label={t("cp.s2.birthTime")}
//           value={d.birthTime}
//           onChange={(e) => set("birthTime", e.target.value)}
//         />
//       </div>

//       {/* Pincode + Caste */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Input
//           label={t("cp.s2.pincode")}
//           value={d.pincode}
//           onChange={(e) => set("pincode", e.target.value)}
//           placeholder={t("cp.s2.pincodePh")}
//         />

//         <Select
//   label={t("cp.s2.caste")}
//   value={d.caste}
//   onChange={(e) => {
//     set("caste", e.target.value);

//     if (e.target.value !== "Other" && e.target.value !== "इतर") {
//       set("customCaste", "");
//     }
//   }}
//   options={casteOptions}
// />

// {(d.caste === "Other" || d.caste === "इतर") && (
//   <Input
//     label={t("cp.s2.customCaste")}
//     placeholder={t("cp.s2.customCastePh")}
//     value={d.customCaste || ""}
//     onChange={(e) => set("customCaste", e.target.value)}
//   />
// )}
//       </div>

//     </div>
//   );
// }



// function Step3({ d, set, t }) {
//   const familyTypeOptions =
//     t("cp.options.familyType", { returnObjects: true }) || [];

//   const fatherOccupationOptions =
//     t("cp.options.fatherOccupation", { returnObjects: true }) || [];

//   const motherOccupationOptions =
//     t("cp.options.motherOccupation", { returnObjects: true }) || [];

//   const siblingsOptions =
//     t("cp.options.siblingsCount", { returnObjects: true }) || [];

//   const dietOptions =
//   t("cp.options.diet", { returnObjects: true }) || [];  

//   return (
//     <div>

//       {/* Father */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Input
//           label={t("cp.s3.fatherName")}
//           placeholder={t("cp.s3.fatherNamePh")}
//           value={d.fatherName}
//           onChange={(e) => set("fatherName", e.target.value)}
//         />

//         <Select
//           label={t("cp.s3.fatherOccupation")}
//           value={d.fatherOccupation}
//           onChange={(e) => set("fatherOccupation", e.target.value)}
//           options={fatherOccupationOptions}
//         />

//       </div>

//       <Input
//         label={t("cp.s3.fatherVillage")}
//         placeholder={t("cp.s3.fatherVillagePh")}
//         value={d.fatherVillage}
//         onChange={(e) => set("fatherVillage", e.target.value)}
//       />

//       {/* Mother */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">

//        <Input
//           label={t("cp.s3.motherName")}
//           placeholder={t("cp.s3.motherNamePh")}
//           value={d.motherName}
//           onChange={(e) => set("motherName", e.target.value)}
//         />        

//         <Select
//           label={t("cp.s3.motherOccupation")}
//           value={d.motherOccupation}
//           onChange={(e) => set("motherOccupation", e.target.value)}
//           options={motherOccupationOptions}
//         />

//         <Input
//         label={t("cp.s3.motherVillage")}
//         placeholder={t("cp.s3.motherVillagePh")}
//         value={d.motherVillage}
//         onChange={(e) => set("motherVillage", e.target.value)}
//       />

//        <Input
//         label={t("cp.s3.relativeSurname")}
//         placeholder={t("cp.s3.relativeSurnamePh")}
//         value={d.relativeSurname}
//         onChange={(e) => set("relativeSurname", e.target.value)}
//       />

//       </div>

//       {/* Siblings */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Select
//           label={t("cp.s3.siblings")}
//           value={d.siblings}
//           onChange={(e) => set("siblings", e.target.value)}
//           options={siblingsOptions}
//         />

//         <Input
//           label={t("cp.s3.siblingsMarried")}
//           placeholder={t("cp.s3.siblingsMarriedPh")}
//           value={d.siblingsMarried}
//           onChange={(e) => set("siblingsMarried", e.target.value)}
//         />

//         <Select
//         label={t("cp.s3.familyType")}
//         value={d.familyType}
//         onChange={(e) => set("familyType", e.target.value)}
//         options={familyTypeOptions}
//       />

//        <Select
//     label={t("cp.s3.diet")}
//     value={d.diet}
//     onChange={(e) => set("diet", e.target.value)}
//     options={dietOptions}
//   />
//       </div>

  

//     </div>
//   );
// }

// function Step4({ d, set, t }) {
//   const educationOptions =
//     t("cp.options.education", { returnObjects: true });

//   const employmentTypeOptions =
//     t("cp.options.employmentType", { returnObjects: true });

//   const incomeOptions =
//     t("cp.options.income", { returnObjects: true });

//   return (
//     <div>

//       {/* Education */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Select
//           label={t("cp.s4.education")}
//           required
//           value={d.education}
//           onChange={(e) => set("education", e.target.value)}
//           options={educationOptions}
//         />

//         <Input
//           label={t("cp.s4.fieldOfStudy")}
//           placeholder={t("cp.s4.fieldOfStudyPh")}
//           value={d.fieldOfStudy}
//           onChange={(e) => set("fieldOfStudy", e.target.value)}
//         />
//       </div>

//       {/* Employment */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Select
//           label={t("cp.s4.employmentType")}
//           required
//           value={d.employmentType}
//           onChange={(e) => set("employmentType", e.target.value)}
//           options={employmentTypeOptions}
//         />

//         <Select
//           label={t("cp.s4.income")}
//           value={d.income}
//           onChange={(e) => set("income", e.target.value)}
//           options={incomeOptions}
//         />
//       </div>

//       {/* Work Location */}
//       <Input
//         label={t("cp.s4.workLocation")}
//         placeholder={t("cp.s4.workLocationPh")}
//         value={d.workLocation}
//         onChange={(e) => set("workLocation", e.target.value)}
//       />

//       {/* About Yourself */}
//       <Textarea
//         label={t("cp.s4.about")}
//         required
//         placeholder={t("cp.s4.aboutPh")}
//         value={d.about}
//         onChange={(e) => set("about", e.target.value)}
//         rows={5}
//       />

//     </div>
//   );
// }



// function Step5({ d, set, t }) {
//   const { i18n } = useTranslation();

//   const partnerMaritalStatusOptions =
//     t("cp.options.partnerMaritalStatus", { returnObjects: true });

//   const partnerEducationOptions =
//     t("cp.options.partnerEducation", { returnObjects: true });

//   const partnerIncomeOptions =
//     t("cp.options.partnerIncome", { returnObjects: true });

//   const toMarathiNumber = (num) => {
//     const marathiDigits = ["०","१","२","३","४","५","६","७","८","९"];
//     return num.toString().replace(/\d/g, d => marathiDigits[d]);
//   };

//   const yearLabel = t("common.years");
//   const isMarathi = i18n.language === "mr";

//   // ── Age options ────────────────────────────────────────────────────────
//   const ageOptions = Array.from({ length: 33 }, (_, i) => {
//     const age = 18 + i;
//     const displayAge = isMarathi ? toMarathiNumber(age) : age;
//     return `${displayAge} ${yearLabel}`;
//   });

//   // Max age options — disable anything <= min age
//   const maxAgeOptions = ageOptions.map((opt, i) => {
//     const age = 18 + i;
//     const minAge = d.partnerAgeMin ? parseInt(d.partnerAgeMin) : null;
//     return {
//       value: opt,
//       label: opt,
//       disabled: minAge !== null && age <= minAge,
//     };
//   });

//   return (
//     <div>

//       {/* Age */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Select
//           label={t("cp.s6.partnerAgeMin")}
//           value={d.partnerAgeMin}
//           onChange={(e) => {
//             const val = e.target.value;
//             set("partnerAgeMin", val);
//             // Clear max if min >= max
//             if (d.partnerAgeMax && val >= d.partnerAgeMax) {
//               set("partnerAgeMax", "");
//             }
//           }}
//           options={ageOptions}
//         />

//         <Select
//           label={t("cp.s6.partnerAgeMax")}
//           value={d.partnerAgeMax}
//           onChange={(e) => set("partnerAgeMax", e.target.value)}
//           options={maxAgeOptions}
//         />
//       </div>

//       {/* Height */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <HeightPicker
//           label={t("cp.s6.partnerHeightMin")}
//           value={d.partnerHeightMin}
//           onChange={(val) => {
//             set("partnerHeightMin", val);
//             if (d.partnerHeightMax) {
//               const [minFt, minIn] = val.split("-").map(Number);
//               const [maxFt, maxIn] = d.partnerHeightMax.split("-").map(Number);
//               if (minFt > maxFt || (minFt === maxFt && minIn >= maxIn)) {
//                 set("partnerHeightMax", "");
//               }
//             }
//           }}
//         />

//         <HeightPicker
//           label={t("cp.s6.partnerHeightMax")}
//           value={d.partnerHeightMax}
//           minValue={d.partnerHeightMin}
//           onChange={(val) => set("partnerHeightMax", val)}
//         />
//       </div>

//       {/* Marital Status + Education */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
//         <Select
//           label={t("cp.s6.partnerMaritalStatus")}
//           value={d.partnerMaritalStatus}
//           onChange={(e) => set("partnerMaritalStatus", e.target.value)}
//           options={partnerMaritalStatusOptions}
//         />

//         <Select
//           label={t("cp.s6.partnerEducation")}
//           value={d.partnerEducation}
//           onChange={(e) => set("partnerEducation", e.target.value)}
//           options={partnerEducationOptions}
//         />

      
//       </div>

//        <Input
//         label={t("cp.s6.preferredSurnames")}
//         placeholder={t("cp.s6.preferredSurnamesPh")}
//         value={d.preferredSurname}
//         onChange={(e) => set("preferredSurname", e.target.value)}
//       />


//       {/* Description */}
//       <Textarea
//         label={t("cp.s6.partnerDesc")}
//         placeholder={t("cp.s6.partnerDescPh")}
//         value={d.partnerDesc}
//         onChange={(e) => set("partnerDesc", e.target.value)}
//         rows={4}
//       />

//     </div>
//   );
// }

// // ✅ onPhotoSelect prop added — actual file parent ला pass करण्यासाठी
// function Step6({ d, set, t, onPhotoSelect }) {
//   const [verifying, setVerifying] = useState(false);
//   const [selectedDoc, setSelectedDoc] = useState(null);

//   const handlePhoto = e => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const url = URL.createObjectURL(file);
//     set("photos", [url]);
//     onPhotoSelect(file); // ✅ actual file parent ला pass करा
//   };
//   const photo = d.photos && d.photos[0];

 

//   return (
//     <div>
//       {/* ── PROFILE PHOTO ── */}
//       <div className="mb-7">
//         <Label>{t("cp.s7.profilePhoto")}</Label>
//         <p className="text-[0.78rem] text-[#9a8c7a] mb-4">
//           {t("cp.s7.photoDesc")}
//         </p>
//         <div className="flex flex-col items-center gap-4">
//           {photo ? (
//             <div className="relative">
//               <img src={photo} alt="Profile"
//                 className="w-32 h-32 rounded-2xl object-cover border-2 border-[#e8c98a] shadow-md" />
//               <button type="button" onClick={() => { set("photos", []); onPhotoSelect(null); }}
//                 className="absolute -top-2 -right-2 w-6 h-6 bg-stone-800 text-white text-xs rounded-full flex items-center justify-center cursor-pointer border-2 border-white hover:bg-red-500 transition-colors">
//                 ×
//               </button>
//               {d.verified && (
//                 <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-[#4a7a4a] rounded-full flex items-center justify-center border-2 border-white text-white text-xs font-bold">
//                   ✓
//                 </div>
//               )}
//             </div>
//           ) : (
//             <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-[#f0ddb8] bg-[#fdf6ec] flex flex-col items-center justify-center">
//               <span className="text-4xl mb-1">👤</span>
//               <span className="text-[0.65rem] text-[#9a8c7a]">No photo yet</span>
//             </div>
//           )}
//           <label className="flex items-center gap-2 px-5 py-2 rounded-xl border border-[#e8c98a] bg-[#fdf6ec] text-[#c2852a] text-[0.8rem] font-semibold cursor-pointer hover:bg-[#f5e8cc] transition-colors">
//             <span>{photo ? t("cp.s7.changePhoto") : t("cp.s7.uploadPhoto")}</span>
//             <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
//           </label>
//         </div>
//       </div>

      
//     </div>
//   );
// }

// /* ─── initial data ───────────────────────────────────────────── */
// const initData = {
//   firstName: "", lastName: "", dob: "", gender: "", maritalStatus: "",
//   height: "", weight: "",  complexion: "", mobile: "", about: "",
//   currentCity: "", currentState: "", country: "", district: "",  taluka: "",
//   birthCity: "", birthTime: "",pincode: "",
//   caste: "",customCaste: "",
//   fatherName: "", fatherOccupation: "", fatherVillage: "", relativeSurname: "",
//   motherName: "", motherOccupation: "", motherVillage: "",
//   familyType: "",siblings: "", siblingsMarried: "",
//   education: "", fieldOfStudy: "", college: "",
//   employmentType: "", occupation: "", company: "", income: "", workLocation: "",
//   diet: "", smoking: "", drinking: "", fitness: "",
//   languages: [], hobbies: [], vehicle: "", property: "",
//   partnerAgeMin: "", partnerAgeMax: "",
//   partnerHeightMin: "", partnerHeightMax: "",
//   partnerMaritalStatus: "", partnerReligion: "", 
//   preferredSurname: "",
//   partnerEducation: "", partnerIncome: "", 
//   partnerDiet: "", partnerManglik: "", partnerDesc: "",
//   photos: [], idDoc: "", verified: false,
// };

// /* ─── main page ──────────────────────────────────────────────── */
// export default function CompleteProfile({ onClose }) {
//   const navigate        = useNavigate();
//   // const { saveProfile } = useProfile();
//   const { t, i18n } = useTranslation();
//   const [step,      setStep]      = useState(1);
//   // const [data,      setData]      = useState(initData);


// const { profileData, saveProfile } = useProfile();
// // ✅ Pre-fill form with existing data so edit mode shows current values
// const [data, setData] = useState({ ...initData, ...profileData });


//   const [toast,     setToast]     = useState(false);
//   const [saving,    setSaving]    = useState(false);   // ✅ loading state
//   const [saveError, setSaveError] = useState("");      // ✅ error state
//   const [photoFile, setPhotoFile] = useState(null);    // ✅ actual photo file
//   const scrollRef = useRef(null);

//   const steps = STEPS(t);

//   const set = (key, val) => setData(d => ({ ...d, [key]: val }));

//   const toggleChip = (key, val) =>
//     setData(d => ({
//       ...d,
//       [key]: d[key].includes(val) ? d[key].filter(x => x !== val) : [...d[key], val],
//     }));

//   const pct = Math.round(((step - 1) / steps.length) * 100);

//   const scrollToTop = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   };

//   const next = () => {
//     if (step < steps.length) { setStep(s => s + 1); scrollToTop(); }
//   };

//   const prev = () => {
//     if (step > 1) { setStep(s => s - 1); scrollToTop(); }
//   };

//   // ✅ API integrated save function
//   const save = async () => {
//     setSaving(true);
//     setSaveError("");

//     try {
//       const loggedInUser = JSON.parse(localStorage.getItem("user"));
//       const userId = loggedInUser?.id;

//       if (!userId) {
//         setSaveError("User not found. Please login again.");
//         setSaving(false);
//         return;
//       }

//       // ✅ FormData बनवा (photo file असल्यामुळे)
//       const formData = new FormData();

//       // सगळे text/array fields append करा
//       Object.keys(data).forEach(key => {
//         if (key === "photos" || key === "idDoc" || key === "verified") return;

//         if (Array.isArray(data[key])) {
//           // languages, hobbies → JSON string म्हणून पाठवा
//           formData.append(key, JSON.stringify(data[key]));
//         } else {
//           formData.append(key, data[key] || "");
//         }
//       });

//       // ✅ Photo file असेल तर append करा
//       if (photoFile) {
//         formData.append("photo", photoFile);
//       }

//       const response = await fetch(
//         `${import.meta.env.VITE_API_BASE_URL}/users/${userId}/profile`,
//         {
//           method: "PATCH",
//           body: formData,
//           // ✅ Content-Type header नको — FormData आपोआप set करतो
//         }
//       );

//       const result = await response.json();

//       if (!response.ok) {
//         setSaveError(result.message || "Profile save failed. Please try again.");
//         setSaving(false);
//         return;
//       }

//       // ✅ localStorage मध्ये updated user save करा
//       localStorage.setItem("user", JSON.stringify(result.user));

//       // ✅ Context update
//       saveProfile(data);

//       // ✅ Success toast दाखवा
//       setToast(true);
//       setTimeout(() => {
//         setToast(false);
//         if (onClose) onClose();
//         else navigate("/profile");
//       }, 2000);

//     } catch (err) {
//       console.error("Profile save error:", err);
//       setSaveError("Network error. Please check your connection.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleKeyDown = (e) => { if (e.key === "Escape" && onClose) onClose(); };

//   const stepInfo = [
//     t("cp.stepInfo.1"),
//     t("cp.stepInfo.2"),
//     t("cp.stepInfo.3"),
//     t("cp.stepInfo.4"),
//     t("cp.stepInfo.5"),
//     t("cp.stepInfo.6"),
//   ];

//   const card = (
//     <div
//       className="w-full max-w-2xl rounded-3xl overflow-hidden flex flex-col"
//       style={{
//         background: "white",
//         boxShadow: "0 8px 48px rgba(28,25,23,0.18)",
//         border: "1px solid #ece8e1",
//         maxHeight: "90vh",
//       }}
//     >
//       {/* ══ CARD HEADER ══ */}
//       <div style={{ background: DARK }}>
//         <div className="px-6 pt-5 pb-3 flex items-center justify-between">
//           <div>
//             <p className="text-[0.62rem] font-bold tracking-[0.12em] uppercase mb-0.5" style={{ color: "#c2852a" }}>
//               {t("cp.header.tag")}
//             </p>
//             <h1 className="text-[1.25rem] font-bold text-white leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
//               {t("cp.header.title")}
//             </h1>
//           </div>
//           <div className="flex items-center gap-2 flex-shrink-0">

//   {/* Language Toggle */}
//   <button
//     onClick={() =>
//       i18n.changeLanguage(
//         i18n.language === "en" ? "mr" : "en"
//       )
//     }
//     className="px-3 py-1 rounded-full border border-[#c2852a] text-[#f4c27a] text-[0.7rem] font-semibold hover:bg-[#c2852a] hover:text-white transition"
//     style={{
//       background: "rgba(194,133,42,0.12)"
//     }}
//   >
//     {i18n.language === "en" ? "मराठी" : "English"}
//   </button>

//   <div
//     className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.72rem] font-bold"
//     style={{
//       background: "rgba(194,133,42,0.18)",
//       color: "#e8c98a"
//     }}
//   >
//     <span>{steps[step - 1].icon}</span>

//     <span>
//       {t("cp.header.stepOf", {
//         step,
//         total: steps.length
//       })}
//     </span>
//   </div>

//   {onClose && (
//     <button
//       onClick={onClose}
//       className="w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer border-none text-lg leading-none"
//       style={{ background: "transparent" }}
//       aria-label="Close"
//     >
//       ×
//     </button>
//   )}
// </div>
//         </div>

//         {/* Progress bar */}
//         <div className="px-6 pb-2">
//           <div className="flex items-center justify-between mb-1.5">
//             <span className="text-[0.68rem] text-white/50">{steps[step-1].label}</span>
//             <span className="text-[0.68rem] font-bold" style={{ color: "#e8c98a" }}>{pct}%</span>
//           </div>
//           <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
//             <div className="h-full rounded-full transition-all duration-500"
//               style={{ width: `${pct}%`, background: "linear-gradient(90deg, #c2852a, #e8c98a)" }} />
//           </div>
//         </div>

//         {/* Step pills */}
//         <div className="flex gap-1.5 px-6 pb-4 mt-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
//           {steps.map(s => {
//             const done = s.id < step, current = s.id === step;
//             return (
//               <button key={s.id} onClick={() => setStep(s.id)}
//                 className="flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.65rem] font-semibold border transition-all cursor-pointer"
//                 style={{
//                   background:  current ? ACCENT : done ? "rgba(194,133,42,0.15)" : "rgba(255,255,255,0.07)",
//                   color:       current ? "white" : done ? "#e8c98a"               : "rgba(255,255,255,0.45)",
//                   borderColor: current ? ACCENT  : done ? "rgba(194,133,42,0.3)"  : "rgba(255,255,255,0.1)",
//                 }}>
//                 <span className="text-[0.7rem]">{done ? "✓" : s.icon}</span>
//                 <span className="hidden sm:inline">{s.label}</span>
//                 <span className="sm:hidden">{s.id}</span>
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* ══ CARD BODY ══ */}
//       <div ref={scrollRef} className="overflow-y-auto flex-1">
//         <div className="px-6 py-5">
//           <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#f0ede9]">
//             <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
//               style={{ background: "#fdf6ec", border: "1px solid #f0ddb8" }}>
//               {steps[step - 1].icon}
//             </div>
//             <div>
//               <h2 className="text-[1.05rem] font-bold text-[#1c1917]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
//                 {steps[step - 1].label}
//               </h2>
//               <p className="text-[0.7rem] text-[#9a8c7a]">{stepInfo[step - 1]}</p>
//             </div>
//           </div>
//           {step === 1 && <Step1 d={data} set={set} t={t} />}
//           {step === 2 && <Step2 d={data} set={set} t={t} />}
//           {step === 3 && <Step3 d={data} set={set} t={t} />}
//           {step === 4 && <Step4 d={data} set={set} t={t} />}
//           {step === 5 && <Step5 d={data} set={set} toggleChip={toggleChip} t={t} />}
//           {step === 6 && <Step6 d={data} set={set} t={t} onPhotoSelect={setPhotoFile} />}
//         </div>
//       </div>

//       {/* ══ CARD FOOTER ══ */}
//       <div className="px-6 py-4 flex flex-col gap-2 flex-shrink-0"
//         style={{ borderTop: "1px solid #ece8e1", background: "#fdfcfa" }}>

//         {/* ✅ Error message */}
//         {saveError && (
//           <p className="text-red-500 text-[0.78rem] text-center bg-red-50 border border-red-200 rounded-lg px-3 py-2">
//             {saveError}
//           </p>
//         )}

//         <div className="flex items-center justify-between gap-3">
//           <button onClick={prev} disabled={step === 1}
//             className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[0.82rem] font-medium transition-all cursor-pointer border"
//             style={{ background: "white", color: "#4a3f35", borderColor: "#ece8e1", opacity: step === 1 ? 0.3 : 1 }}
//             onMouseEnter={e => { if (step > 1) e.currentTarget.style.borderColor = ACCENT; }}
//             onMouseLeave={e => { e.currentTarget.style.borderColor = "#ece8e1"; }}>
//             {t("cp.footer.back")}
//           </button>

//           <div className="flex items-center gap-1.5">
//             {steps.map(s => (
//               <div key={s.id} onClick={() => setStep(s.id)} className="rounded-full transition-all duration-300 cursor-pointer"
//                 style={{ width: s.id === step ? 20 : 6, height: 6,
//                   background: s.id === step ? ACCENT : s.id < step ? "#e8c98a" : "#ece8e1" }} />
//             ))}
//           </div>

//           {step < steps.length ? (
//             <button onClick={next}
//               className="px-6 py-2.5 rounded-xl text-white text-[0.82rem] font-semibold cursor-pointer border-none"
//               style={{ background: ACCENT, boxShadow: "0 2px 12px rgba(194,133,42,0.3)" }}
//               onMouseEnter={e => e.currentTarget.style.background = "#a8701f"}
//               onMouseLeave={e => e.currentTarget.style.background = ACCENT}>
//               {t("cp.footer.next")}
//             </button>
//           ) : (
//             // ✅ Save button with loading + disabled state
//             <button onClick={save} disabled={saving}
//               className="px-6 py-2.5 rounded-xl text-white text-[0.82rem] font-semibold cursor-pointer border-none disabled:opacity-60 disabled:cursor-not-allowed"
//               style={{ background: "#4a7a4a", boxShadow: "0 2px 12px rgba(74,122,74,0.3)" }}
//               onMouseEnter={e => { if (!saving) e.currentTarget.style.background = "#3a6a3a"; }}
//               onMouseLeave={e => { if (!saving) e.currentTarget.style.background = "#4a7a4a"; }}>
//               {saving ? "Saving..." : t("cp.footer.save")}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   /* ── Success toast component ── */
//   const successToast = (
//     <>
//       <style>{`
//         @keyframes popIn { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
//         @keyframes drawCircle { from { stroke-dashoffset: 200; } to { stroke-dashoffset: 0; } }
//         @keyframes drawTick   { from { stroke-dashoffset: 60;  } to { stroke-dashoffset: 0; } }
//       `}</style>
//       <div className="w-full max-w-sm rounded-3xl flex flex-col items-center text-center px-8 py-10 bg-white border border-[#ece8e1] shadow-2xl"
//         style={{ animation: "popIn 0.35s cubic-bezier(0.34,1.56,0.64,1)" }}>
//         <div className="mb-5">
//           <svg width="88" height="88" viewBox="0 0 96 96">
//             <circle cx="48" cy="48" r="44" fill="#fdf6ec" stroke="#f0ddb8" strokeWidth="2" />
//             <circle cx="48" cy="48" r="38" fill="none" stroke="#c2852a" strokeWidth="3.5"
//               strokeLinecap="round" strokeDasharray="200" strokeDashoffset="0"
//               style={{ animation: "drawCircle 0.6s ease forwards", transformOrigin: "center", transform: "rotate(-90deg)" }} />
//             <polyline points="30,50 43,63 66,36" fill="none" stroke="#c2852a"
//               strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
//               strokeDasharray="60" strokeDashoffset="0"
//               style={{ animation: "drawTick 0.4s 0.5s ease both" }} />
//           </svg>
//         </div>
//         <span className="text-[0.62rem] font-bold tracking-widest uppercase text-[#c2852a] mb-2">
//           {t("cp.toast.tag")}
//         </span>
//         <h2 className="text-[1.6rem] font-bold text-[#1c1917] mb-1.5"
//           style={{ fontFamily: "'Cormorant Garamond', serif" }}>
//           {t("cp.toast.title")}
//         </h2>
//         <p className="text-[#9a8c7a] text-[0.83rem] mb-5">
//           {t("cp.toast.subtitle")}
//         </p>
//         <div className="w-10 h-px bg-[#f0ddb8] mb-5" />
//         <div className="flex items-center gap-5">
//           <div className="text-center">
//             <p className="text-[1.2rem] font-bold text-[#1c1917]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>8×</p>
//             <p className="text-[0.62rem] text-[#9a8c7a] uppercase tracking-wide mt-0.5">{t("cp.toast.responses")}</p>
//           </div>
//           <div className="w-px h-8 bg-[#f0ddb8]" />
//           <div className="text-center">
//             <p className="text-[1.2rem] font-bold text-[#1c1917]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>100%</p>
//             <p className="text-[0.62rem] text-[#9a8c7a] uppercase tracking-wide mt-0.5">{t("cp.toast.complete")}</p>
//           </div>
//           <div className="w-px h-8 bg-[#f0ddb8]" />
//           <div className="text-center">
//             <p className="text-[1.2rem] font-bold text-[#4a7a4a]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>✓</p>
//             <p className="text-[0.62rem] text-[#9a8c7a] uppercase tracking-wide mt-0.5">{t("cp.toast.verified")}</p>
//           </div>
//         </div>
//       </div>
//     </>
//   );

//   /* ── When used as modal overlay ── */
//   if (onClose) {
//     return (
//       <>
//         <style>{`body { overflow: hidden; }`}</style>
//         {toast && (
//           <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-stone-950/70 backdrop-blur-sm">
//             {successToast}
//           </div>
//         )}
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
//           style={{ background: "rgba(28,25,23,0.65)", backdropFilter: "blur(4px)" }}
//           onKeyDown={handleKeyDown}
//         >
//           <div className="absolute inset-0" onClick={onClose} />
//           <div className="relative z-10 w-full max-w-2xl">{card}</div>
//         </div>
//       </>
//     );
//   }

//   /* ── When used as standalone page (fallback) ── */
//   return (
//     <div className="min-h-screen flex items-start justify-center py-10 pt-20 px-4 pb-16"
//       style={{ background: "#f9f7f4", fontFamily: "'Inter', sans-serif" }}>
//       <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
//       {toast && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 backdrop-blur-sm">
//           {successToast}
//         </div>
//       )}
//       {card}
//     </div>
//   );
// }





import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useProfile } from "../context/ProfileContext";
import { useTranslation } from "react-i18next";
import { locationData } from "../data/locationData";

/* ─── constants ──────────────────────────────────────────────── */
const ACCENT  = "#c2852a";
const DARK    = "#1c1917";
const BORDER  = "#ece8e1";
const MUTED   = "#9a8c7a";

const STEPS = (t) => [
  { id: 1, label: t("cp.steps.basic"),     icon: "👤" },
  { id: 2, label: t("cp.steps.personal"),  icon: "🏠" },
  { id: 3, label: t("cp.steps.family"),    icon: "👨‍👩‍👧" },
  { id: 4, label: t("cp.steps.education"), icon: "🎓" },
  { id: 5, label: t("cp.steps.partner"),   icon: "💑" },
  { id: 6, label: t("cp.steps.photos"),    icon: "📸" },
];

/* ─── step completion field map ──────────────────────────────── */
const STEP_FIELDS = {
  1: ["firstName", "lastName", "dob", "gender", "maritalStatus", "height", "weight", "mobile"],
  2: ["currentState", "district", "taluka", "currentCity", "birthCity", "birthTime", "pincode", "caste"],
  3: ["fatherName", "motherName", "familyType", "diet"],
  4: ["education", "employmentType", "about"],
  5: ["partnerAgeMin", "partnerAgeMax", "partnerEducation"],
  6: ["photos"],
};

/* ─── small shared primitives ────────────────────────────────── */
function Label({ children, required }) {
  return (
    <label className="block text-[0.68rem] font-bold tracking-[0.1em] uppercase text-[#9a8c7a] mb-1.5">
      {children}{required && <span className="text-[#c2852a] ml-0.5">*</span>}
    </label>
  );
}

function Input({ label, required, type = "text", placeholder, value, onChange, ...rest }) {
  const [focus, setFocus] = useState(false);
  return (
    <div className="mb-4">
      {label && <Label required={required}>{label}</Label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width: "100%", padding: "9px 13px",
          border: `1.5px solid ${focus ? ACCENT : BORDER}`,
          borderRadius: 9, fontFamily: "'Inter', sans-serif",
          fontSize: "0.83rem", color: DARK,
          outline: "none", transition: "border-color 0.18s",
          background: "white",
        }}
        {...rest}
      />
    </div>
  );
}

function Select({ label, required, value, onChange, options = [], placeholder, disabled }) {
  const [focus, setFocus] = useState(false);
  const safeOptions = Array.isArray(options) ? options : [];
  const normalised = safeOptions.map(o =>
    typeof o === "string" ? { value: o, label: o } : o
  );
  return (
    <div className="mb-4">
      {label && <Label required={required}>{label}</Label>}
      <select
        value={value}
        onChange={onChange}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        disabled={disabled}
        style={{
          width: "100%", padding: "9px 13px",
          border: `1.5px solid ${focus ? ACCENT : BORDER}`,
          borderRadius: 9, fontFamily: "'Inter', sans-serif",
          fontSize: "0.83rem", color: value ? DARK : MUTED,
          outline: "none", cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.5 : 1,
          transition: "border-color 0.18s", appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%239a8c7a'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
          paddingRight: 30, background: "white",
        }}
      >
        <option value="">{placeholder || "Select…"}</option>
        {normalised.map(({ value: val, label: lbl, disabled: optDisabled }) => (
          <option key={val} value={val} disabled={optDisabled}>{lbl}</option>
        ))}
      </select>
    </div>
  );
}

function Textarea({ label, required, placeholder, value, onChange, rows = 3 }) {
  const [focus, setFocus] = useState(false);
  return (
    <div className="mb-4">
      {label && <Label required={required}>{label}</Label>}
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width: "100%", padding: "9px 13px",
          border: `1.5px solid ${focus ? ACCENT : BORDER}`,
          borderRadius: 9, fontFamily: "'Inter', sans-serif",
          fontSize: "0.83rem", color: DARK,
          outline: "none", transition: "border-color 0.18s",
          resize: "vertical", background: "white",
        }}
      />
    </div>
  );
}

function Chips({ label, options, selected, onToggle }) {
  const safeOptions = Array.isArray(options) ? options : [];
  const safeSelected = Array.isArray(selected) ? selected : [];
  return (
    <div className="mb-4">
      {label && <Label>{label}</Label>}
      <div className="flex flex-wrap gap-2">
        {safeOptions.map(o => {
          const active = safeSelected.includes(o);
          return (
            <button
              key={o} type="button" onClick={() => onToggle(o)}
              className="text-[0.78rem] px-3 py-1.5 rounded-full border transition-all duration-150 cursor-pointer"
              style={{
                background:  active ? ACCENT : "white",
                color:       active ? "white" : MUTED,
                borderColor: active ? ACCENT  : BORDER,
                fontFamily:  "'Inter', sans-serif",
              }}
            >{o}</button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── step forms ─────────────────────────────────────────────── */

function HeightPicker({ value, onChange, label, minValue }) {
  const feet   = value ? value.split("-")[0] : "";
  const inches = value ? value.split("-")[1] : "";
  const minFt  = minValue ? Number(minValue.split("-")[0]) : null;
  const minIn  = minValue ? Number(minValue.split("-")[1]) : null;

  useEffect(() => {
    if (!minValue || !value) return;
    const [curFt, curIn] = value.split("-").map(Number);
    if (curFt === minFt && curIn <= minIn) onChange("");
    if (curFt < minFt) onChange("");
  }, [minValue]);

  return (
    <div className="mb-4">
      {label && <Label>{label}</Label>}
      <div style={{ display: "flex", gap: 8 }}>
        <select
          value={feet}
          onChange={e => onChange(e.target.value ? `${e.target.value}-${inches || "0"}` : "")}
          style={{
            flex: 1, padding: "9px 13px", border: "1.5px solid #ece8e1",
            borderRadius: 9, fontFamily: "'Inter', sans-serif", fontSize: "0.83rem",
            color: feet ? "#1c1917" : "#9a8c7a", outline: "none", cursor: "pointer",
            appearance: "none", background: "white",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%239a8c7a'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 30,
          }}
          onFocus={e => e.target.style.borderColor = "#c2852a"}
          onBlur={e => e.target.style.borderColor = "#ece8e1"}
        >
          <option value="">ft</option>
          {[4,5,6,7].map(f => (
            <option key={f} value={f} disabled={minFt !== null && f < minFt}>{f} ft</option>
          ))}
        </select>
        <select
          value={inches}
          onChange={e => onChange(`${feet || "5"}-${e.target.value}`)}
          disabled={!feet}
          style={{
            flex: 1, padding: "9px 13px", border: "1.5px solid #ece8e1",
            borderRadius: 9, fontFamily: "'Inter', sans-serif", fontSize: "0.83rem",
            color: inches !== "" ? "#1c1917" : "#9a8c7a", outline: "none",
            cursor: feet ? "pointer" : "not-allowed", opacity: feet ? 1 : 0.5,
            appearance: "none", background: "white",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%239a8c7a'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 30,
          }}
          onFocus={e => e.target.style.borderColor = "#c2852a"}
          onBlur={e => e.target.style.borderColor = "#ece8e1"}
        >
          <option value="">in</option>
          {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
            <option key={i} value={i} disabled={minFt !== null && Number(feet) === minFt && i <= minIn}>{i} in</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function Step1({ d, set, t }) {
  const genderOptions     = t("cp.options.gender",       { returnObjects: true });
  const maritalOptions    = t("cp.options.maritalStatus", { returnObjects: true });
  const complexionOptions = t("cp.options.complexion",   { returnObjects: true });

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Input label={t("cp.s1.firstName")} required placeholder={t("cp.s1.firstNamePh")} value={d.firstName} onChange={e => set("firstName", e.target.value)} />
        <Input label={t("cp.s1.lastName")}  required placeholder={t("cp.s1.lastNamePh")}  value={d.lastName}  onChange={e => set("lastName",  e.target.value)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Input label={t("cp.s1.dob")} required type="date" value={d.dob} onChange={e => set("dob", e.target.value)} />
        <Select label={t("cp.s1.gender")} required value={d.gender} onChange={e => set("gender", e.target.value)} options={genderOptions} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Select label={t("cp.s1.maritalStatus")} required value={d.maritalStatus} onChange={e => set("maritalStatus", e.target.value)} options={maritalOptions} />
        <Select label={t("cp.s1.complexion")} value={d.complexion} onChange={e => set("complexion", e.target.value)} options={complexionOptions} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 items-end">
        <HeightPicker label={t("cp.s1.height")} value={d.height} onChange={val => set("height", val)} />
        <div className="mb-4">
          <Label>{t("cp.s1.weight")}</Label>
          <div style={{ position: "relative" }}>
            <input
              placeholder="80" value={d.weight}
              onChange={e => set("weight", e.target.value)}
              style={{ width: "100%", padding: "9px 40px 9px 13px", border: "1.5px solid #ece8e1", borderRadius: 9, fontFamily: "'Inter', sans-serif", fontSize: "0.83rem", color: "#1c1917", outline: "none", background: "white", boxSizing: "border-box" }}
              onFocus={e => e.target.style.borderColor = "#c2852a"}
              onBlur={e => e.target.style.borderColor = "#ece8e1"}
            />
            <span style={{ position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)", fontSize: "0.78rem", color: "#9a8c7a", pointerEvents: "none" }}>kg</span>
          </div>
        </div>
      </div>
      <Input label={t("cp.s1.mobile")} required type="tel" placeholder={t("cp.s1.mobilePh")} value={d.mobile}
        onChange={e => { const value = e.target.value.replace(/\D/g, "").slice(0, 10); set("mobile", value); }} />
    </div>
  );
}

function Step2({ d, set, t }) {
  const indiaData = locationData.India;
  const stateList   = indiaData.states || [];
  const districtList = indiaData.districts?.[d.currentState] || [];
  const talukaList   = indiaData.talukas?.[d.district] || [];

  const stateOptions    = stateList.map(item => ({ value: item, label: t(`locationLabels.${item}`, item) }));
  const districtOptions = districtList.map(item => ({ value: item, label: t(`locationLabels.${item}`, item) }));
  const talukaOptions   = talukaList.map(item => ({ value: item, label: t(`locationLabels.${item}`, item) }));
  const casteOptions    = t("cp.options.caste", { returnObjects: true }) || [];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Select label={t("cp.s2.currentState")} value={d.currentState} onChange={e => { set("currentState", e.target.value); set("district", ""); set("taluka", ""); }} options={stateOptions} />
        <Select label={t("cp.s2.district")} value={d.district} onChange={e => { set("district", e.target.value); set("taluka", ""); }} options={districtOptions} disabled={!d.currentState} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Select label={t("cp.s2.taluka")} value={d.taluka} onChange={e => set("taluka", e.target.value)} options={talukaOptions} disabled={!d.district} />
        <Input label={t("cp.s2.currentCity")} value={d.currentCity} onChange={e => set("currentCity", e.target.value)} placeholder={t("cp.s2.currentCityPh")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Input label={t("cp.s2.birthCity")} value={d.birthCity} onChange={e => set("birthCity", e.target.value)} placeholder={t("cp.s2.birthCityPh")} />
        <Input type="time" label={t("cp.s2.birthTime")} value={d.birthTime} onChange={e => set("birthTime", e.target.value)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Input label={t("cp.s2.pincode")} value={d.pincode} onChange={e => set("pincode", e.target.value)} placeholder={t("cp.s2.pincodePh")} />
        <Select label={t("cp.s2.caste")} value={d.caste}
          onChange={e => { set("caste", e.target.value); if (e.target.value !== "Other" && e.target.value !== "इतर") set("customCaste", ""); }}
          options={casteOptions} />
        {(d.caste === "Other" || d.caste === "इतर") && (
          <Input label={t("cp.s2.customCaste")} placeholder={t("cp.s2.customCastePh")} value={d.customCaste || ""} onChange={e => set("customCaste", e.target.value)} />
        )}
      </div>
    </div>
  );
}

function Step3({ d, set, t }) {
  const familyTypeOptions       = t("cp.options.familyType",        { returnObjects: true }) || [];
  const fatherOccupationOptions = t("cp.options.fatherOccupation",  { returnObjects: true }) || [];
  const motherOccupationOptions = t("cp.options.motherOccupation",  { returnObjects: true }) || [];
  const siblingsOptions         = t("cp.options.siblingsCount",     { returnObjects: true }) || [];
  const dietOptions             = t("cp.options.diet",              { returnObjects: true }) || [];

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Input label={t("cp.s3.fatherName")} placeholder={t("cp.s3.fatherNamePh")} value={d.fatherName} onChange={e => set("fatherName", e.target.value)} />
        <Select label={t("cp.s3.fatherOccupation")} value={d.fatherOccupation} onChange={e => set("fatherOccupation", e.target.value)} options={fatherOccupationOptions} />
      </div>
      <Input label={t("cp.s3.fatherVillage")} placeholder={t("cp.s3.fatherVillagePh")} value={d.fatherVillage} onChange={e => set("fatherVillage", e.target.value)} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Input label={t("cp.s3.motherName")} placeholder={t("cp.s3.motherNamePh")} value={d.motherName} onChange={e => set("motherName", e.target.value)} />
        <Select label={t("cp.s3.motherOccupation")} value={d.motherOccupation} onChange={e => set("motherOccupation", e.target.value)} options={motherOccupationOptions} />
        <Input label={t("cp.s3.motherVillage")} placeholder={t("cp.s3.motherVillagePh")} value={d.motherVillage} onChange={e => set("motherVillage", e.target.value)} />
        <Input label={t("cp.s3.relativeSurname")} placeholder={t("cp.s3.relativeSurnamePh")} value={d.relativeSurname} onChange={e => set("relativeSurname", e.target.value)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Select label={t("cp.s3.siblings")} value={d.siblings} onChange={e => set("siblings", e.target.value)} options={siblingsOptions} />
        <Input label={t("cp.s3.siblingsMarried")} placeholder={t("cp.s3.siblingsMarriedPh")} value={d.siblingsMarried} onChange={e => set("siblingsMarried", e.target.value)} />
        <Select label={t("cp.s3.familyType")} value={d.familyType} onChange={e => set("familyType", e.target.value)} options={familyTypeOptions} />
        <Select label={t("cp.s3.diet")} value={d.diet} onChange={e => set("diet", e.target.value)} options={dietOptions} />
      </div>
    </div>
  );
}

function Step4({ d, set, t }) {
  const educationOptions      = t("cp.options.education",       { returnObjects: true });
  const employmentTypeOptions = t("cp.options.employmentType",  { returnObjects: true });
  const incomeOptions         = t("cp.options.income",          { returnObjects: true });

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Select label={t("cp.s4.education")} required value={d.education} onChange={e => set("education", e.target.value)} options={educationOptions} />
        <Input label={t("cp.s4.fieldOfStudy")} placeholder={t("cp.s4.fieldOfStudyPh")} value={d.fieldOfStudy} onChange={e => set("fieldOfStudy", e.target.value)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Select label={t("cp.s4.employmentType")} required value={d.employmentType} onChange={e => set("employmentType", e.target.value)} options={employmentTypeOptions} />
        <Select label={t("cp.s4.income")} value={d.income} onChange={e => set("income", e.target.value)} options={incomeOptions} />
      </div>
      <Input label={t("cp.s4.workLocation")} placeholder={t("cp.s4.workLocationPh")} value={d.workLocation} onChange={e => set("workLocation", e.target.value)} />
      <Textarea label={t("cp.s4.about")} required placeholder={t("cp.s4.aboutPh")} value={d.about} onChange={e => set("about", e.target.value)} rows={5} />
    </div>
  );
}

function Step5({ d, set, t }) {
  const { i18n } = useTranslation();
  const partnerMaritalStatusOptions = t("cp.options.partnerMaritalStatus", { returnObjects: true });
  const partnerEducationOptions     = t("cp.options.partnerEducation",     { returnObjects: true });

  const toMarathiNumber = (num) => {
    const marathiDigits = ["०","१","२","३","४","५","६","७","८","९"];
    return num.toString().replace(/\d/g, d => marathiDigits[d]);
  };

  const yearLabel = t("common.years");
  const isMarathi = i18n.language === "mr";

  const ageOptions = Array.from({ length: 33 }, (_, i) => {
    const age = 18 + i;
    const displayAge = isMarathi ? toMarathiNumber(age) : age;
    return `${displayAge} ${yearLabel}`;
  });

  const maxAgeOptions = ageOptions.map((opt, i) => {
    const age = 18 + i;
    const minAge = d.partnerAgeMin ? parseInt(d.partnerAgeMin) : null;
    return { value: opt, label: opt, disabled: minAge !== null && age <= minAge };
  });

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Select label={t("cp.s6.partnerAgeMin")} value={d.partnerAgeMin}
          onChange={e => { const val = e.target.value; set("partnerAgeMin", val); if (d.partnerAgeMax && val >= d.partnerAgeMax) set("partnerAgeMax", ""); }}
          options={ageOptions} />
        <Select label={t("cp.s6.partnerAgeMax")} value={d.partnerAgeMax} onChange={e => set("partnerAgeMax", e.target.value)} options={maxAgeOptions} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <HeightPicker label={t("cp.s6.partnerHeightMin")} value={d.partnerHeightMin}
          onChange={val => {
            set("partnerHeightMin", val);
            if (d.partnerHeightMax) {
              const [minFt, minIn] = val.split("-").map(Number);
              const [maxFt, maxIn] = d.partnerHeightMax.split("-").map(Number);
              if (minFt > maxFt || (minFt === maxFt && minIn >= maxIn)) set("partnerHeightMax", "");
            }
          }} />
        <HeightPicker label={t("cp.s6.partnerHeightMax")} value={d.partnerHeightMax} minValue={d.partnerHeightMin} onChange={val => set("partnerHeightMax", val)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Select label={t("cp.s6.partnerMaritalStatus")} value={d.partnerMaritalStatus} onChange={e => set("partnerMaritalStatus", e.target.value)} options={partnerMaritalStatusOptions} />
        <Select label={t("cp.s6.partnerEducation")} value={d.partnerEducation} onChange={e => set("partnerEducation", e.target.value)} options={partnerEducationOptions} />
      </div>
      <Input label={t("cp.s6.preferredSurnames")} placeholder={t("cp.s6.preferredSurnamesPh")} value={d.preferredSurname} onChange={e => set("preferredSurname", e.target.value)} />
      <Textarea label={t("cp.s6.partnerDesc")} placeholder={t("cp.s6.partnerDescPh")} value={d.partnerDesc} onChange={e => set("partnerDesc", e.target.value)} rows={4} />
    </div>
  );
}

function Step6({ d, set, t, onPhotoSelect }) {
  const handlePhoto = e => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    set("photos", [url]);
    onPhotoSelect(file);
  };
  const photo = d.photos && d.photos[0];

  return (
    <div>
      <div className="mb-7">
        <Label>{t("cp.s7.profilePhoto")}</Label>
        <p className="text-[0.78rem] text-[#9a8c7a] mb-4">{t("cp.s7.photoDesc")}</p>
        <div className="flex flex-col items-center gap-4">
          {photo ? (
            <div className="relative">
              <img src={photo} alt="Profile" className="w-32 h-32 rounded-2xl object-cover border-2 border-[#e8c98a] shadow-md" />
              <button type="button" onClick={() => { set("photos", []); onPhotoSelect(null); }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-stone-800 text-white text-xs rounded-full flex items-center justify-center cursor-pointer border-2 border-white hover:bg-red-500 transition-colors">×</button>
              {d.verified && (
                <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-[#4a7a4a] rounded-full flex items-center justify-center border-2 border-white text-white text-xs font-bold">✓</div>
              )}
            </div>
          ) : (
            <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-[#f0ddb8] bg-[#fdf6ec] flex flex-col items-center justify-center">
              <span className="text-4xl mb-1">👤</span>
              <span className="text-[0.65rem] text-[#9a8c7a]">No photo yet</span>
            </div>
          )}
          <label className="flex items-center gap-2 px-5 py-2 rounded-xl border border-[#e8c98a] bg-[#fdf6ec] text-[#c2852a] text-[0.8rem] font-semibold cursor-pointer hover:bg-[#f5e8cc] transition-colors">
            <span>{photo ? t("cp.s7.changePhoto") : t("cp.s7.uploadPhoto")}</span>
            <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          </label>
        </div>
      </div>
    </div>
  );
}

/* ─── initial data ───────────────────────────────────────────── */
const initData = {
  firstName: "", lastName: "", dob: "", gender: "", maritalStatus: "",
  height: "", weight: "", complexion: "", mobile: "", about: "",
  currentCity: "", currentState: "", country: "", district: "", taluka: "",
  birthCity: "", birthTime: "", pincode: "",
  caste: "", customCaste: "",
  fatherName: "", fatherOccupation: "", fatherVillage: "", relativeSurname: "",
  motherName: "", motherOccupation: "", motherVillage: "",
  familyType: "", siblings: "", siblingsMarried: "",
  education: "", fieldOfStudy: "", college: "",
  employmentType: "", occupation: "", company: "", income: "", workLocation: "",
  diet: "", smoking: "", drinking: "", fitness: "",
  languages: [], hobbies: [], vehicle: "", property: "",
  partnerAgeMin: "", partnerAgeMax: "",
  partnerHeightMin: "", partnerHeightMax: "",
  partnerMaritalStatus: "", partnerReligion: "",
  preferredSurname: "",
  partnerEducation: "", partnerIncome: "",
  partnerDiet: "", partnerManglik: "", partnerDesc: "",
  photos: [], idDoc: "", verified: false,
};

/* ─── main page ──────────────────────────────────────────────── */
export default function CompleteProfile({ onClose }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(1);

  const { profileData, saveProfile } = useProfile();
  const [data, setData] = useState({ ...initData, ...profileData });

  const [toast,     setToast]     = useState(false);
  const [saving,    setSaving]    = useState(false);
  const [saveError, setSaveError] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const scrollRef = useRef(null);

  const steps = STEPS(t);

  const set = (key, val) => setData(d => ({ ...d, [key]: val }));

  const toggleChip = (key, val) =>
    setData(d => ({
      ...d,
      [key]: d[key].includes(val) ? d[key].filter(x => x !== val) : [...d[key], val],
    }));

  
  useEffect(() => {
    const timer = setTimeout(() => {
      saveProfile(data);
    }, 600);
    return () => clearTimeout(timer);
  }, [data]);

  /* ── Field-based step completion ── */
  const isStepComplete = (stepId) => {
    const fields = STEP_FIELDS[stepId];
    return fields.every((field) => {
      const value = data[field];
      if (Array.isArray(value)) return value.length > 0;
      return value !== undefined && value !== null && String(value).trim() !== "";
    });
  };

  /* overall % still based on all trackable fields */
  const pct = (() => {
    const allFields = Object.values(STEP_FIELDS).flat();
    const filled = allFields.filter(field => {
      const value = data[field];
      if (Array.isArray(value)) return value.length > 0;
      return value !== undefined && value !== null && String(value).trim() !== "";
    }).length;
    return Math.round((filled / allFields.length) * 100);
  })();

  const scrollToTop = () => {
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
  };

  const next = () => { if (step < steps.length) { setStep(s => s + 1); scrollToTop(); } };
  const prev = () => { if (step > 1) { setStep(s => s - 1); scrollToTop(); } };

  const save = async () => {
    setSaving(true);
    setSaveError("");
    try {
      const loggedInUser = JSON.parse(localStorage.getItem("user"));
      const userId = loggedInUser?.id;
      if (!userId) { setSaveError("User not found. Please login again."); setSaving(false); return; }

      const formData = new FormData();
      Object.keys(data).forEach(key => {
        if (key === "photos" || key === "idDoc" || key === "verified") return;
        if (Array.isArray(data[key])) formData.append(key, JSON.stringify(data[key]));
        else formData.append(key, data[key] || "");
      });
      if (photoFile) formData.append("photo", photoFile);

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/users/${userId}/profile`,
        { method: "PATCH", body: formData, headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } } // 🆕 login token
      );
      const result = await response.json();
      if (!response.ok) { setSaveError(result.message || "Profile save failed. Please try again."); setSaving(false); return; }

      localStorage.setItem("user", JSON.stringify(result.user));
      saveProfile(data);
      setToast(true);
      // 🆕 सगळे steps पूर्ण (100%) आणि payment बाकी / plan संपला असेल तर payment page
      const planActive = result.user.paymentStatus === "paid" && new Date(result.user.paymentExpiresAt || 0) > new Date();
      const goToPayment = pct === 100 && !planActive;
      setTimeout(() => { setToast(false); if (goToPayment) navigate("/payment"); else if (onClose) onClose(); else navigate("/profile"); }, 2000);
    } catch (err) {
      console.error("Profile save error:", err);
      setSaveError("Network error. Please check your connection.");
    } finally {
      setSaving(false);
    }
  };

  const handleKeyDown = (e) => { if (e.key === "Escape" && onClose) onClose(); };

  const stepInfo = [
    t("cp.stepInfo.1"), t("cp.stepInfo.2"), t("cp.stepInfo.3"),
    t("cp.stepInfo.4"), t("cp.stepInfo.5"), t("cp.stepInfo.6"),
  ];

  const card = (
    <div className="w-full max-w-2xl rounded-3xl overflow-hidden flex flex-col"
      style={{ background: "white", boxShadow: "0 8px 48px rgba(28,25,23,0.18)", border: "1px solid #ece8e1", maxHeight: "90vh" }}>

      {/* ══ CARD HEADER ══ */}
      <div style={{ background: DARK }}>
        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <div>
            <p className="text-[0.62rem] font-bold tracking-[0.12em] uppercase mb-0.5" style={{ color: "#c2852a" }}>{t("cp.header.tag")}</p>
            <h1 className="text-[1.25rem] font-bold text-white leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{t("cp.header.title")}</h1>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => i18n.changeLanguage(i18n.language === "en" ? "mr" : "en")}
              className="px-3 py-1 rounded-full border border-[#c2852a] text-[#f4c27a] text-[0.7rem] font-semibold hover:bg-[#c2852a] hover:text-white transition"
              style={{ background: "rgba(194,133,42,0.12)" }}>
              {i18n.language === "en" ? "मराठी" : "English"}
            </button>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.72rem] font-bold"
              style={{ background: "rgba(194,133,42,0.18)", color: "#e8c98a" }}>
              <span>{steps[step - 1].icon}</span>
              <span>{t("cp.header.stepOf", { step, total: steps.length })}</span>
            </div>
            {onClose && (
              <button onClick={onClose}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer border-none text-lg leading-none"
                style={{ background: "transparent" }} aria-label="Close">×</button>
            )}
          </div>
        </div>

        {/* Progress bar — now based on field completion, not step navigation */}
        <div className="px-6 pb-2">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[0.68rem] text-white/50">{steps[step - 1].label}</span>
            <span className="text-[0.68rem] font-bold" style={{ color: "#e8c98a" }}>{pct}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
            <div className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, background: "linear-gradient(90deg, #c2852a, #e8c98a)" }} />
          </div>
        </div>

        {/* Step pills — ✓ only when step fields are all filled */}
        <div className="flex gap-1.5 px-6 pb-4 mt-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {steps.map(s => {
            const done    = isStepComplete(s.id);   // ← field-based, not s.id < step
            const current = s.id === step;
            return (
              <button key={s.id} onClick={() => setStep(s.id)}
                className="flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.65rem] font-semibold border transition-all cursor-pointer"
                style={{
                  background:  current ? ACCENT : done ? "rgba(194,133,42,0.15)" : "rgba(255,255,255,0.07)",
                  color:       current ? "white" : done ? "#e8c98a"               : "rgba(255,255,255,0.45)",
                  borderColor: current ? ACCENT  : done ? "rgba(194,133,42,0.3)"  : "rgba(255,255,255,0.1)",
                }}>
                <span className="text-[0.7rem]">{done ? "✓" : s.icon}</span>
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">{s.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ══ CARD BODY ══ */}
      <div ref={scrollRef} className="overflow-y-auto flex-1">
        <div className="px-6 py-5">
          <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#f0ede9]">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
              style={{ background: "#fdf6ec", border: "1px solid #f0ddb8" }}>
              {steps[step - 1].icon}
            </div>
            <div>
              <h2 className="text-[1.05rem] font-bold text-[#1c1917]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{steps[step - 1].label}</h2>
              <p className="text-[0.7rem] text-[#9a8c7a]">{stepInfo[step - 1]}</p>
            </div>
          </div>
          {step === 1 && <Step1 d={data} set={set} t={t} />}
          {step === 2 && <Step2 d={data} set={set} t={t} />}
          {step === 3 && <Step3 d={data} set={set} t={t} />}
          {step === 4 && <Step4 d={data} set={set} t={t} />}
          {step === 5 && <Step5 d={data} set={set} toggleChip={toggleChip} t={t} />}
          {step === 6 && <Step6 d={data} set={set} t={t} onPhotoSelect={setPhotoFile} />}
        </div>
      </div>

      {/* ══ CARD FOOTER ══ */}
      <div className="px-6 py-4 flex flex-col gap-2 flex-shrink-0"
        style={{ borderTop: "1px solid #ece8e1", background: "#fdfcfa" }}>
        {saveError && (
          <p className="text-red-500 text-[0.78rem] text-center bg-red-50 border border-red-200 rounded-lg px-3 py-2">{saveError}</p>
        )}
        <div className="flex items-center justify-between gap-3">
          <button onClick={prev} disabled={step === 1}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[0.82rem] font-medium transition-all cursor-pointer border"
            style={{ background: "white", color: "#4a3f35", borderColor: "#ece8e1", opacity: step === 1 ? 0.3 : 1 }}
            onMouseEnter={e => { if (step > 1) e.currentTarget.style.borderColor = ACCENT; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#ece8e1"; }}>
            {t("cp.footer.back")}
          </button>

          <div className="flex items-center gap-1.5">
            {steps.map(s => (
              <div key={s.id} onClick={() => setStep(s.id)} className="rounded-full transition-all duration-300 cursor-pointer"
                style={{ width: s.id === step ? 20 : 6, height: 6,
                  background: s.id === step ? ACCENT : isStepComplete(s.id) ? "#e8c98a" : "#ece8e1" }} />
            ))}
          </div>

          {step < steps.length ? (
            <button onClick={next}
              className="px-6 py-2.5 rounded-xl text-white text-[0.82rem] font-semibold cursor-pointer border-none"
              style={{ background: ACCENT, boxShadow: "0 2px 12px rgba(194,133,42,0.3)" }}
              onMouseEnter={e => e.currentTarget.style.background = "#a8701f"}
              onMouseLeave={e => e.currentTarget.style.background = ACCENT}>
              {t("cp.footer.next")}
            </button>
          ) : (
            <button onClick={save} disabled={saving}
              className="px-6 py-2.5 rounded-xl text-white text-[0.82rem] font-semibold cursor-pointer border-none disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ background: "#4a7a4a", boxShadow: "0 2px 12px rgba(74,122,74,0.3)" }}
              onMouseEnter={e => { if (!saving) e.currentTarget.style.background = "#3a6a3a"; }}
              onMouseLeave={e => { if (!saving) e.currentTarget.style.background = "#4a7a4a"; }}>
              {saving ? "Saving..." : t("cp.footer.save")}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  /* ── Success toast ── */
  const successToast = (
    <>
      <style>{`
        @keyframes popIn { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
        @keyframes drawCircle { from { stroke-dashoffset: 200; } to { stroke-dashoffset: 0; } }
        @keyframes drawTick   { from { stroke-dashoffset: 60;  } to { stroke-dashoffset: 0; } }
      `}</style>
      <div className="w-full max-w-sm rounded-3xl flex flex-col items-center text-center px-8 py-10 bg-white border border-[#ece8e1] shadow-2xl"
        style={{ animation: "popIn 0.35s cubic-bezier(0.34,1.56,0.64,1)" }}>
        <div className="mb-5">
          <svg width="88" height="88" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="44" fill="#fdf6ec" stroke="#f0ddb8" strokeWidth="2" />
            <circle cx="48" cy="48" r="38" fill="none" stroke="#c2852a" strokeWidth="3.5"
              strokeLinecap="round" strokeDasharray="200" strokeDashoffset="0"
              style={{ animation: "drawCircle 0.6s ease forwards", transformOrigin: "center", transform: "rotate(-90deg)" }} />
            <polyline points="30,50 43,63 66,36" fill="none" stroke="#c2852a"
              strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray="60" strokeDashoffset="0"
              style={{ animation: "drawTick 0.4s 0.5s ease both" }} />
          </svg>
        </div>
        <span className="text-[0.62rem] font-bold tracking-widest uppercase text-[#c2852a] mb-2">{t("cp.toast.tag")}</span>
        <h2 className="text-[1.6rem] font-bold text-[#1c1917] mb-1.5" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{t("cp.toast.title")}</h2>
        <p className="text-[#9a8c7a] text-[0.83rem] mb-5">{t("cp.toast.subtitle")}</p>
        <div className="w-10 h-px bg-[#f0ddb8] mb-5" />
        <div className="flex items-center gap-5">
          <div className="text-center">
            <p className="text-[1.2rem] font-bold text-[#1c1917]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>8×</p>
            <p className="text-[0.62rem] text-[#9a8c7a] uppercase tracking-wide mt-0.5">{t("cp.toast.responses")}</p>
          </div>
          <div className="w-px h-8 bg-[#f0ddb8]" />
          <div className="text-center">
            <p className="text-[1.2rem] font-bold text-[#1c1917]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>100%</p>
            <p className="text-[0.62rem] text-[#9a8c7a] uppercase tracking-wide mt-0.5">{t("cp.toast.complete")}</p>
          </div>
          <div className="w-px h-8 bg-[#f0ddb8]" />
          <div className="text-center">
            <p className="text-[1.2rem] font-bold text-[#4a7a4a]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>✓</p>
            <p className="text-[0.62rem] text-[#9a8c7a] uppercase tracking-wide mt-0.5">{t("cp.toast.verified")}</p>
          </div>
        </div>
      </div>
    </>
  );

  if (onClose) {
    return (
      <>
        <style>{`body { overflow: hidden; }`}</style>
        {toast && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-stone-950/70 backdrop-blur-sm">
            {successToast}
          </div>
        )}
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
          style={{ background: "rgba(28,25,23,0.65)", backdropFilter: "blur(4px)" }}
          onKeyDown={handleKeyDown}>
          <div className="absolute inset-0" onClick={onClose} />
          <div className="relative z-10 w-full max-w-2xl">{card}</div>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen flex items-start justify-center py-10 pt-20 px-4 pb-16"
      style={{ background: "#f9f7f4", fontFamily: "'Inter', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      {toast && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 backdrop-blur-sm">
          {successToast}
        </div>
      )}
      {card}
    </div>
  );
}