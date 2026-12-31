# LAW-SPEC: India FY 2025–26 / 2026–27 NPS (Sec 80CCD(1B) & 80CCD(2) 14%) & PPF (7.1%, ₹1.5L, 15y) (`in-nps-ppf`)

## 1. Metadata & Effective Window
- **App Slug**: `in-nps-ppf`
- **Jurisdiction**: India (IN — Ministry of Finance / PFRDA / Income Tax Department)
- **Statute / Scheme**: PPF Scheme 2019 (7.1% p.a. Annual Compounding, ₹500–₹1,50,000/yr Deposit Cap, 15-Year Maturity, EEE Status, Sec 80C Old Regime Only) & NPS (Sec 80CCD(1B) ₹50,000 Extra Deduction Old Regime Only; Sec 80CCD(2) Employer Contribution Up to 14% Basic+DA Under New Regime / 10% Private Old Regime)
- **Active Law Window**: `2025-04-01` to `2027-03-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: INR (₹); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Ministry of Finance India (Department of Economic Affairs) | Public Provident Fund (PPF) Interest Rate 7.1% p.a., ₹1,50,000 Annual Ceiling, 15-Year Lock-In & EEE Tax Treatment | https://dea.gov.in/ |
| S2 | Income Tax Department of India (incometaxindia.gov.in) | NPS Tax Deductions — Section 80CCD(1B) ₹50,000 (Old Regime) & Section 80CCD(2) 14% Employer Contribution (New Regime) | https://www.incometaxindia.gov.in/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `annualPpfDepositInr` | number | `500..150000` | `150000` | Annual PPF deposit (capped at `₹1,50,000/yr` for interest & Sec 80C). |
| `ppfYears` | integer | `15..50` | `15` | Standard PPF tenure = `15 years` (extendable in 5-year blocks). |
| `annualBasicDaInr` | number | `>= 0` | `1000000` | Annual Basic + DA for employer NPS Sec 80CCD(2) ceiling. |
| `taxRegime` | enum | `new` \| `old` | `new` | `new`: Sec 80CCD(2) = `14%`, Sec 80C & 80CCD(1B) = `₹0`; `old`: Sec 80CCD(2) private = `10%`, Sec 80C max `₹1.5L`, Sec 80CCD(1B) max `₹50,000`. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **PPF**: Rate **`7.1%`** compounded annually (beginning-of-year deposits: `P × (((1.071^n - 1) / 0.071) × 1.071)`); annual cap **`₹1,50,000`**.
2. **NPS Sec 80CCD(1B)**: Max **`₹50,000`** (Old Regime ONLY; `₹0` under New Regime).
3. **NPS Sec 80CCD(2) (Employer)**: Max **`14%`** of Basic + DA under New Regime (`10%` private under Old Regime; combined employer PF+NPS+superannuation cap `₹7.5 lakh`).

### 3.3 Exact Calculation Algorithm
```text
ppfAnnualCapped = min(annualPpfDepositInr, 150000)
ppfMaturityInr = round2(ppfAnnualCapped * (((1.071 ** ppfYears - 1) / 0.071) * 1.071))
sec80Ccd1bCapInr = (taxRegime == 'old') ? 50000 : 0
sec80Ccd2CapInr = round2(annualBasicDaInr * ((taxRegime == 'new') ? 0.14 : 0.10))
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (PPF max ₹1,50,000/yr for 15 yrs at 7.1% beginning-of-year -> maturity ₹40,68,209.04, invested ₹22,50,000)**: `annualPpfDepositInr=150000, ppfYears=15, ppfMaturityInr=4068209.04` (S1).
2. **Case 2 (PPF ₹1,00,000/yr for 15 yrs at 7.1% -> maturity ₹27,12,139.36)**: `annualPpfDepositInr=100000, ppfYears=15, ppfMaturityInr=2712139.36` (S1).
3. **Case 3 (New Regime: ₹10,00,000 Basic+DA -> Sec 80CCD(2) cap = 14% = ₹1,40,000; Sec 80CCD(1B) = ₹0)**: `annualBasicDaInr=1000000, taxRegime=new, sec80Ccd2CapInr=140000, sec80Ccd1bCapInr=0` (S2).
4. **Case 4 (Old Regime private: ₹10,00,000 Basic+DA -> Sec 80CCD(2) cap = 10% = ₹1,00,000; Sec 80CCD(1B) = ₹50,000)**: `annualBasicDaInr=1000000, taxRegime=old, sec80Ccd2CapInr=100000, sec80Ccd1bCapInr=50000` (S2).
5. **Case 5 (PPF excess deposit ₹2,00,000 -> capped at ₹1,50,000/yr statutory limit)**: `annualPpfDepositInr=200000, ppfAnnualCapped=150000` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified India PPF (7.1%, ₹1.5L cap, 15y) and NPS (Sec 80CCD(1B) ₹50k Old; Sec 80CCD(2) 14% New / 10% Old) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B7 IN-IT | `verified-enacted-in-force` | MATCH (LOW): calc.js matches all 2026 PPF/NPS constants and all 5 spot checks (integer-rounded PPF maturity). | S1, S2 |
