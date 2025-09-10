import React, { useState } from "react";

export default function InstallmentCalculator() {
  const [price, setPrice] = useState();
  const [chargePct, setChargePct] = useState(0);
  const [result, setResult] = useState(null);

  const formatINR = (n) =>
    n.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    });

  const calculate = () => {
    const chargeAmt = (price * chargePct) / 100;

    const percentages = [
      { name: "1st Installment", pct: 10 },
      { name: "2nd Installment", pct: 20 },
      { name: "3rd Installment", pct: 30 },
      { name: "After Delivery", pct: 40 },
    ];

    let sum = 0;
    const rows = percentages.map((r) => {
      // console.log(r.pct,"r.pct")
      const amt = (chargeAmt * r.pct) / 100;
      sum += amt;
      console.log(amt, "sum");
      return { ...r, amt };
    });

    setResult({
      basePrice: price,
      chargePct,
      chargeAmt,
      rows,
      sum,
    });
  };

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        padding: 20,
        maxWidth: 700,
        margin: "auto",
      }}
    >
      <h1>Installment Calculator</h1>

      <div
        style={{
          border: "1px solid #ddd",
          padding: 16,
          borderRadius: 8,
          marginBottom: 20,
        }}
      >
        <label style={{ display: "block", marginTop: 10, fontSize: 14 }}>
          Price
        </label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          style={{ padding: 8, width: 200, marginTop: 5 }}
        />

        <label style={{ display: "block", marginTop: 10, fontSize: 14 }}>
          Charge (%)
        </label>
        <input
          type="number"
          value={chargePct}
          onChange={(e) => setChargePct(Number(e.target.value))}
          style={{ padding: 8, width: 200, marginTop: 5 }}
        />

        <br />
        <button
          onClick={calculate}
          style={{
            padding: "8px 12px",
            marginTop: 15,
            background: "#111",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Calculate
        </button>
      </div>

      {result && (
        <div style={{ border: "1px solid #ddd", padding: 16, borderRadius: 8 }}>
          <h2>Result</h2>
          <div>
            <p>Base Price: ₹ {formatINR(result.basePrice)}</p>
            <p>
              Charge ({result.chargePct}%):{" "}
              <strong>₹ {formatINR(result.chargeAmt)}</strong>
            </p>
          </div>

          <table
            style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    border: "1px solid #ddd",
                    padding: 10,
                    textAlign: "left",
                  }}
                >
                  Installment
                </th>
                <th style={{ border: "1px solid #ddd", padding: 10 }}>
                  Percentage
                </th>
                <th style={{ border: "1px solid #ddd", padding: 10 }}>
                  Amount (₹)
                </th>
              </tr>
            </thead>
            <tbody>
              {result.rows.map((r, i) => (
                <tr key={i}>
                  <td
                    style={{
                      border: "1px solid #ddd",
                      padding: 10,
                      textAlign: "left",
                    }}
                  >
                    {r.name}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: 10 }}>
                    {r.pct}%
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: 10 }}>
                    ₹ {formatINR(r.amt)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th
                  colSpan="2"
                  style={{
                    border: "1px solid #ddd",
                    padding: 10,
                    textAlign: "right",
                  }}
                >
                  Total
                </th>
                <th style={{ border: "1px solid #ddd", padding: 10 }}>
                  ₹ {formatINR(result.sum)}
                </th>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}
