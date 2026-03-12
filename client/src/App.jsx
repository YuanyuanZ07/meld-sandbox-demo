import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5050";

const defaultForm = {
  countryCode: "US",
  sourceCurrencyCode: "USD",
  destinationCurrencyCode: "BTC",
  paymentMethodType: "CREDIT_DEBIT_CARD",
  sourceAmount: 100,
};

function App() {
  const [form, setForm] = useState(defaultForm);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "sourceAmount" ? Number(value) : value,
    }));
  };

  const getQuotes = async () => {
    setLoading(true);
    setError("");
    setQuotes([]);

    try {
      const res = await axios.post(`${API_URL}/api/quote`, form);
      setQuotes(res.data.quotes || []);
      setResponseData(res.data);
    } catch (err) {
      console.error("Quote request failed:", err);

      setError(
        err.response?.data?.details?.message ||
          err.response?.data?.message ||
          "Could not load quotes from the sandbox API."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>Meld Quote Sandbox Demo</h1>
      <p className="subtitle">
        A simple sandbox demo for retrieving crypto purchase quotes through a custom backend.
      </p>

      <div className="form-card">
        <div className="form-grid">
          <div>
            <label htmlFor="countryCode">Country Code</label>
            <input
              id="countryCode"
              name="countryCode"
              value={form.countryCode}
              onChange={handleChange}
              placeholder="US"
            />
          </div>

          <div>
            <label htmlFor="sourceCurrencyCode">Source Currency</label>
            <input
              id="sourceCurrencyCode"
              name="sourceCurrencyCode"
              value={form.sourceCurrencyCode}
              onChange={handleChange}
              placeholder="USD"
            />
          </div>

          <div>
            <label htmlFor="destinationCurrencyCode">Destination Currency</label>
            <input
              id="destinationCurrencyCode"
              name="destinationCurrencyCode"
              value={form.destinationCurrencyCode}
              onChange={handleChange}
              placeholder="BTC"
            />
          </div>

          <div>
            <label htmlFor="paymentMethodType">Payment Method</label>
            <input
              id="paymentMethodType"
              name="paymentMethodType"
              value={form.paymentMethodType}
              onChange={handleChange}
              placeholder="CREDIT_DEBIT_CARD"
            />
          </div>

          <div>
            <label htmlFor="sourceAmount">Source Amount</label>
            <input
              id="sourceAmount"
              type="number"
              name="sourceAmount"
              value={form.sourceAmount}
              onChange={handleChange}
              placeholder="100"
            />
          </div>
        </div>

        <button onClick={getQuotes} disabled={loading} className="primary-btn">
          {loading ? "Loading..." : "Get Quotes"}
        </button>

        {error && <p className="error-text">{error}</p>}
      </div>

      {quotes.length > 0 && (
        <div className="results-section">
          <h2>Provider Quotes</h2>

          {quotes.map((quote, index) => (
            <div className="quote-card" key={index}>
              <h3 className="provider-title">{quote.serviceProvider || "N/A"}</h3>

              <p>
                <strong>Transaction Type:</strong> {quote.transactionType || "N/A"}
              </p>
              <p>
                <strong>Source Amount:</strong> {quote.sourceAmount}{" "}
                {quote.sourceCurrencyCode}
              </p>
              <p>
                <strong>Destination Amount:</strong>{" "}
                {quote.destinationAmount ?? "N/A"} {quote.destinationCurrencyCode}
              </p>
              <p>
                <strong>Total Fee:</strong> {quote.totalFee ?? "N/A"}
              </p>
              <p>
                <strong>Exchange Rate:</strong> {quote.exchangeRate ?? "N/A"}
              </p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default App;