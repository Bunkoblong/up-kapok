import { useState } from "react";

// ===== ข้อมูลห้องซ้อม (แก้หลังสำรวจจริง) =====
const ROOMS = [
  { id: 1, name: "ห้องซ้อม A", capacity: 50, desc: "อาคารกีฬา ชั้น 1" },
  { id: 2, name: "ห้องซ้อม B", capacity: 30, desc: "อาคารกีฬา ชั้น 1" },
  { id: 3, name: "โดมกลาง", capacity: 80, desc: "ลานกิจกรรมหลัก" },
  { id: 4, name: "ห้องกิจกรรม 1", capacity: 20, desc: "อาคารกิจกรรม ชั้น 2" },
  { id: 5, name: "ห้องกิจกรรม 2", capacity: 15, desc: "อาคารกิจกรรม ชั้น 2" },
];

const TIME_SLOTS = ["14:00–15:00", "15:00–16:00", "16:00–17:00"];

const DAYS = (() => {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
})();

const formatDateShort = (d) =>
  d.toLocaleDateString("th-TH", { weekday: "short", day: "numeric", month: "short" });

const formatDateFull = (d) =>
  d.toLocaleDateString("th-TH", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const dateKey = (d) => d.toISOString().slice(0, 10);

const INITIAL_BOOKINGS = {
  [`${dateKey(DAYS[0])}-1-14:00–15:00`]: { name: "น.ส.วิภา", classroom: "ม.4/3", count: 28 },
  [`${dateKey(DAYS[0])}-3-15:00–16:00`]: { name: "นายสมชาย", classroom: "ม.4/7", count: 45 },
};

const StepBar = ({ step }) => {
  const steps = ["ข้อมูลผู้จอง", "จำนวนคน", "เลือกวัน & ห้อง"];
  return (
    <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 32 }}>
      {steps.map((label, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : 0 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <div style={{
              width: 34, height: 34, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: "bold", flexShrink: 0,
              background: step > i + 1 ? "#16a34a" : step === i + 1 ? "#7C3AED" : "#e5e7eb",
              color: step >= i + 1 ? "#fff" : "#9ca3af",
              transition: "all 0.3s",
              boxShadow: step === i + 1 ? "0 0 0 4px #ede9fe" : "none",
            }}>
              {step > i + 1 ? "✓" : i + 1}
            </div>
            <span style={{
              fontSize: 10, textAlign: "center", maxWidth: 64,
              color: step === i + 1 ? "#7C3AED" : step > i + 1 ? "#16a34a" : "#9ca3af",
              fontWeight: step === i + 1 ? "bold" : "normal",
            }}>{label}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{
              flex: 1, height: 2, margin: "0 6px", marginBottom: 22,
              background: step > i + 1 ? "#16a34a" : "#e5e7eb",
              transition: "background 0.3s",
            }} />
          )}
        </div>
      ))}
    </div>
  );
};

export default function CheerBooking() {
  const [step, setStep] = useState(1);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);

  const [prefix, setPrefix] = useState("");
  const [firstName, setFirstName] = useState("");
  const [classNum, setClassNum] = useState("");

  const [count, setCount] = useState("");

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const countNum = parseInt(count) || 0;
  const eligibleRooms = ROOMS.filter(r => r.capacity >= countNum);
  const dk = dateKey(DAYS[selectedDay]);
  const slotKey = (roomId, slot) => `${dk}-${roomId}-${slot}`;
  const isBooked = (roomId, slot) => !!bookings[slotKey(roomId, slot)];

  const step1Valid = prefix && firstName.trim() && classNum;
  const step2Valid = countNum >= 1;
  const step3Valid = selectedRoom && selectedSlot;

  const fullName = `${prefix}${firstName}`;
  const classroom = classNum ? `ม.4/${classNum}` : "";

  const handleConfirm = () => {
    const key = slotKey(selectedRoom.id, selectedSlot);
    setBookings(prev => ({ ...prev, [key]: { name: fullName, classroom, count: countNum } }));
    setResult({ name: fullName, classroom, count: countNum, room: selectedRoom.name, slot: selectedSlot, day: formatDateFull(DAYS[selectedDay]) });
    setDone(true);
  };

  const reset = () => {
    setStep(1); setDone(false); setResult(null);
    setPrefix(""); setFirstName(""); setClassNum("");
    setCount(""); setSelectedDay(0); setSelectedRoom(null); setSelectedSlot(null);
  };

  if (done && result) return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Sarabun','Noto Sans Thai',sans-serif", padding: 16,
    }}>
      <div style={{
        background: "#fff", borderRadius: 20, padding: "40px 28px",
        maxWidth: 420, width: "100%", textAlign: "center",
        boxShadow: "0 20px 60px #00000015",
      }}>
        <div style={{ fontSize: 60, marginBottom: 8 }}>🎊</div>
        <div style={{ fontSize: 22, fontWeight: "bold", color: "#14532d", marginBottom: 4 }}>จองสำเร็จ!</div>
        <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 24 }}>ถ่ายหน้าจอนี้เก็บไว้เป็นหลักฐานนะครับ</div>
        <div style={{
          background: "#f0fdf4", border: "1.5px solid #bbf7d0",
          borderRadius: 14, padding: "18px 20px", textAlign: "left", marginBottom: 24,
        }}>
          {[
            ["👤 ผู้จอง", result.name],
            ["🏫 ห้องเรียน", result.classroom],
            ["👥 จำนวน", `${result.count} คน`],
            ["🏟 ห้องซ้อม", result.room],
            ["📅 วัน", result.day],
            ["🕐 เวลา", result.slot],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14, gap: 8 }}>
              <span style={{ color: "#6b7280", flexShrink: 0 }}>{k}</span>
              <span style={{ fontWeight: "bold", color: "#14532d", textAlign: "right" }}>{v}</span>
            </div>
          ))}
        </div>
        <button onClick={reset} style={{
          width: "100%", padding: 14, background: "#7C3AED", color: "#fff",
          border: "none", borderRadius: 12, fontSize: 15, fontFamily: "inherit",
          fontWeight: "bold", cursor: "pointer",
        }}>จองใหม่อีกครั้ง</button>
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #f5f3ff 0%, #ede9fe 100%)",
      fontFamily: "'Sarabun','Noto Sans Thai',sans-serif",
    }}>
      <div style={{ background: "#7C3AED", padding: "20px 24px 28px", color: "#fff" }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, opacity: 0.7, marginBottom: 4 }}>ระบบจองห้องซ้อม</div>
          <div style={{ fontSize: 22, fontWeight: "bold" }}>🎊 จองห้องซ้อมเชียร์</div>
        </div>
      </div>

      <div style={{ maxWidth: 520, margin: "0 auto", padding: "28px 16px" }}>
        <StepBar step={step} />

        {/* STEP 1 */}
        {step === 1 && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: 18, fontWeight: "bold", color: "#1f2937", marginBottom: 4 }}>ข้อมูลผู้จอง</div>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 24 }}>กรอกข้อมูลของคนที่รับผิดชอบการจองนี้</div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>คำนำหน้า <span style={{ color: "#ef4444" }}>*</span></div>
              <div style={{ display: "flex", gap: 10 }}>
                {["นาย", "น.ส."].map(p => (
                  <button key={p} onClick={() => setPrefix(p)} style={{
                    flex: 1, padding: "13px",
                    border: prefix === p ? "2px solid #7C3AED" : "2px solid #e5e7eb",
                    borderRadius: 12, background: prefix === p ? "#7C3AED" : "#fff",
                    color: prefix === p ? "#fff" : "#374151",
                    fontSize: 16, fontFamily: "inherit", fontWeight: "bold",
                    cursor: "pointer", transition: "all 0.15s",
                  }}>{p}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 6 }}>ชื่อจริง <span style={{ color: "#ef4444" }}>*</span></div>
              <input
                type="text"
                placeholder={prefix === "นาย" ? "เช่น สมชาย" : "เช่น วิภา"}
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                style={{
                  width: "100%", padding: "11px 14px",
                  border: "1.5px solid #e5e7eb", borderRadius: 10,
                  fontSize: 15, fontFamily: "inherit", outline: "none",
                  boxSizing: "border-box", background: "#fafafa",
                }}
                onFocus={e => e.target.style.borderColor = "#7C3AED"}
                onBlur={e => e.target.style.borderColor = "#e5e7eb"}
              />
              {prefix && firstName && (
                <div style={{ marginTop: 6, fontSize: 13, color: "#7C3AED", fontWeight: "bold" }}>✓ {prefix}{firstName}</div>
              )}
            </div>

            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>
                ห้องเรียน <span style={{ color: "#ef4444" }}>*</span>
                <span style={{ fontSize: 11, marginLeft: 4, opacity: 0.6 }}>(ม.4/1 – ม.4/21)</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {Array.from({ length: 21 }, (_, i) => String(i + 1)).map(n => (
                  <button key={n} onClick={() => setClassNum(n)} style={{
                    width: 46, height: 46,
                    border: classNum === n ? "2px solid #7C3AED" : "2px solid #e5e7eb",
                    borderRadius: 10, background: classNum === n ? "#7C3AED" : "#fff",
                    color: classNum === n ? "#fff" : "#374151",
                    fontSize: 14, fontFamily: "inherit",
                    fontWeight: classNum === n ? "bold" : "normal",
                    cursor: "pointer", transition: "all 0.15s",
                  }}>{n}</button>
                ))}
              </div>
              {classNum && (
                <div style={{ marginTop: 8, fontSize: 13, color: "#7C3AED", fontWeight: "bold" }}>✓ ม.4/{classNum}</div>
              )}
            </div>

            <button onClick={() => setStep(2)} disabled={!step1Valid} style={{
              width: "100%", padding: 14,
              background: step1Valid ? "#7C3AED" : "#d1d5db",
              color: "#fff", border: "none", borderRadius: 12,
              fontSize: 16, fontFamily: "inherit", fontWeight: "bold",
              cursor: step1Valid ? "pointer" : "not-allowed", transition: "background 0.2s",
            }}>ถัดไป →</button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: 18, fontWeight: "bold", color: "#1f2937", marginBottom: 4 }}>จำนวนคนที่จะมาซ้อม</div>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 20 }}>ระบบจะแสดงห้องที่จุได้พอให้เลือก</div>

            <div style={{
              background: "#faf5ff", border: "1.5px solid #e9d5ff",
              borderRadius: 12, padding: "14px 18px", marginBottom: 20, fontSize: 14,
            }}>
              <span style={{ color: "#6b7280" }}>ผู้จอง: </span>
              <span style={{ fontWeight: "bold", color: "#7C3AED" }}>{fullName} · ม.4/{classNum}</span>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 6 }}>จำนวนน้อง (คน) <span style={{ color: "#ef4444" }}>*</span></div>
              <input
                type="number" min="1" max="500" placeholder="เช่น 25"
                value={count} onChange={e => setCount(e.target.value)}
                style={{
                  width: "100%", padding: "14px", border: "1.5px solid #e5e7eb", borderRadius: 10,
                  fontSize: 28, fontFamily: "inherit", fontWeight: "bold",
                  outline: "none", boxSizing: "border-box", background: "#fafafa", textAlign: "center",
                }}
              />
              {countNum > 0 && (
                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>ห้องที่รองรับได้:</div>
                  {eligibleRooms.length === 0 ? (
                    <div style={{ background: "#fef2f2", border: "1.5px solid #fecaca", borderRadius: 10, padding: "12px 16px", fontSize: 14, color: "#dc2626" }}>
                      ⚠️ ไม่มีห้องที่จุได้พอ กรุณาลดจำนวนหรือติดต่อเจ้าหน้าที่
                    </div>
                  ) : eligibleRooms.map(r => (
                    <div key={r.id} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      background: "#fff", border: "1.5px solid #e9d5ff",
                      borderRadius: 10, padding: "10px 14px", marginBottom: 8, fontSize: 14,
                    }}>
                      <div>
                        <span style={{ fontWeight: "bold", color: "#1f2937" }}>{r.name}</span>
                        <div style={{ fontSize: 11, color: "#6b7280" }}>{r.desc}</div>
                      </div>
                      <span style={{ background: "#f3e8ff", color: "#7C3AED", borderRadius: 6, padding: "2px 10px", fontSize: 12, fontWeight: "bold", flexShrink: 0 }}>
                        จุ {r.capacity} คน
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, padding: 14, background: "none", border: "1.5px solid #d1d5db", borderRadius: 12, fontSize: 15, fontFamily: "inherit", cursor: "pointer", color: "#6b7280" }}>← ย้อนกลับ</button>
              <button onClick={() => setStep(3)} disabled={!step2Valid || eligibleRooms.length === 0} style={{
                flex: 2, padding: 14,
                background: step2Valid && eligibleRooms.length > 0 ? "#7C3AED" : "#d1d5db",
                color: "#fff", border: "none", borderRadius: 12,
                fontSize: 16, fontFamily: "inherit", fontWeight: "bold",
                cursor: step2Valid && eligibleRooms.length > 0 ? "pointer" : "not-allowed",
              }}>ถัดไป →</button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: 18, fontWeight: "bold", color: "#1f2937", marginBottom: 4 }}>เลือกวัน & ห้องซ้อม</div>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 20 }}>เวลา 14:00–17:00 · แสดงห้องที่จุ {countNum} คนได้</div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>เลือกวัน</div>
              <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
                {DAYS.map((d, i) => (
                  <button key={i} onClick={() => { setSelectedDay(i); setSelectedSlot(null); setSelectedRoom(null); }} style={{
                    padding: "8px 13px", borderRadius: 10, flexShrink: 0,
                    border: i === selectedDay ? "2px solid #7C3AED" : "2px solid #e5e7eb",
                    background: i === selectedDay ? "#7C3AED" : "#fff",
                    color: i === selectedDay ? "#fff" : "#374151",
                    cursor: "pointer", fontSize: 12, fontFamily: "inherit",
                    fontWeight: i === selectedDay ? "bold" : "normal", transition: "all 0.15s",
                  }}>
                    {i === 0 ? "วันนี้" : formatDateShort(d)}
                  </button>
                ))}
              </div>
            </div>

            {eligibleRooms.map(r => (
              <div key={r.id} style={{
                background: "#fff", borderRadius: 14, marginBottom: 12, overflow: "hidden",
                border: selectedRoom?.id === r.id ? "2px solid #7C3AED" : "1.5px solid #e5e7eb",
                transition: "border 0.2s",
              }}>
                <div style={{
                  padding: "12px 16px",
                  background: selectedRoom?.id === r.id ? "#7C3AED" : "#f9fafb",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div>
                    <span style={{ fontWeight: "bold", fontSize: 15, color: selectedRoom?.id === r.id ? "#fff" : "#1f2937" }}>{r.name}</span>
                    <span style={{ fontSize: 12, marginLeft: 8, color: selectedRoom?.id === r.id ? "#ede9fe" : "#6b7280" }}>{r.desc}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: "bold", color: selectedRoom?.id === r.id ? "#c4b5fd" : "#7C3AED", flexShrink: 0 }}>จุ {r.capacity} คน</span>
                </div>
                <div style={{ padding: "12px 16px", display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {TIME_SLOTS.map(slot => {
                    const booked = isBooked(r.id, slot);
                    const active = selectedRoom?.id === r.id && selectedSlot === slot;
                    return (
                      <button key={slot} disabled={booked} onClick={() => { setSelectedRoom(r); setSelectedSlot(slot); }} style={{
                        flex: 1, minWidth: 100, padding: "10px 8px",
                        borderRadius: 10, fontSize: 13, fontFamily: "inherit",
                        cursor: booked ? "not-allowed" : "pointer",
                        border: active ? "2px solid #7C3AED" : "1.5px solid #e5e7eb",
                        background: booked ? "#f3f4f6" : active ? "#7C3AED" : "#fff",
                        color: booked ? "#9ca3af" : active ? "#fff" : "#374151",
                        fontWeight: active ? "bold" : "normal",
                        transition: "all 0.15s",
                        textDecoration: booked ? "line-through" : "none",
                      }}>
                        {slot}{booked ? " 🔒" : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {step3Valid && (
              <div style={{ background: "#faf5ff", border: "1.5px solid #e9d5ff", borderRadius: 12, padding: "14px 18px", marginBottom: 16, fontSize: 14 }}>
                <div style={{ fontWeight: "bold", color: "#7C3AED", marginBottom: 4 }}>สรุปการจอง</div>
                <div style={{ color: "#1f2937" }}>{selectedRoom.name} · {selectedSlot}</div>
                <div style={{ color: "#6b7280", fontSize: 13 }}>{fullName} · ม.4/{classNum} · {countNum} คน · {formatDateShort(DAYS[selectedDay])}</div>
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setStep(2)} style={{ flex: 1, padding: 14, background: "none", border: "1.5px solid #d1d5db", borderRadius: 12, fontSize: 15, fontFamily: "inherit", cursor: "pointer", color: "#6b7280" }}>← ย้อนกลับ</button>
              <button onClick={handleConfirm} disabled={!step3Valid} style={{
                flex: 2, padding: 14,
                background: step3Valid ? "#7C3AED" : "#d1d5db",
                color: "#fff", border: "none", borderRadius: 12,
                fontSize: 16, fontFamily: "inherit", fontWeight: "bold",
                cursor: step3Valid ? "pointer" : "not-allowed",
              }}>✓ ยืนยันการจอง</button>
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:none } }
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance:none }
      `}</style>
    </div>
  );
}
