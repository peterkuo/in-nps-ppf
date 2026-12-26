'use strict';

// India PPF vs NPS Retirement & Tax Savings Engine (FY 2025-2026 / AY 2026-27)
// All monetary amounts are in Indian Rupees (INR).
const PPF_RATE = 7.1;
const PPF_ANNUAL_CAP = 150000;
const SEC_80C_CAP = 150000;
const NPS_80CCD1B_CAP = 50000;
const NPS_80CCD2_CAP_NEW = 14;
const NPS_80CCD2_CAP_OLD = 10;
const NPS_LUMPSUM_RATIO = 0.60;
const NPS_ANNUITY_RATIO = 0.40;

const VALID_SLABS = [0, 5, 10, 15, 20, 30];
const VALID_EMP_PCT = [0, 10, 14];
const VALID_YEARS = [15, 20, 25, 30];

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const regime = input.regime === 'old' ? 'old' : 'new';
  const rawSlab = Number(input.slabPct);
  const slabPct = VALID_SLABS.includes(rawSlab) ? rawSlab : 30;
  const ownContrib = Math.round(clampNumber(input.ownContrib, 5000, 500000, 150000));
  const rawEmp = Number(input.empPct);
  const empPct = VALID_EMP_PCT.includes(rawEmp) ? rawEmp : 14;
  const basicDa = Math.round(clampNumber(input.basicDa, 200000, 10000000, 1200000));
  const rawYears = Number(input.years);
  const years = VALID_YEARS.includes(rawYears) ? rawYears : 15;
  const npsRate = Math.round(clampNumber(input.npsRate, 6.0, 14.0, 10.0) * 10) / 10;
  const annuityRate = Math.round(clampNumber(input.annuityRate, 4.0, 9.0, 6.0) * 10) / 10;
  const used80C = Math.round(clampNumber(input.used80C, 0, SEC_80C_CAP, 0));
  const includeCess = input.includeCess !== false;
  const inspectYear = Math.round(clampNumber(input.inspectYear, 1, years, years));
  return {
    regime,
    slabPct,
    ownContrib,
    empPct,
    basicDa,
    years,
    npsRate,
    annuityRate,
    used80C,
    includeCess,
    inspectYear
  };
}

function computeComparison(input = {}) {
  const cfg = normalizeConfig(input);
  const effRate = (cfg.slabPct / 100) * (cfg.includeCess ? 1.04 : 1);

  // PPF statutory rules: Rs 1.5L/year cap, 7.1% GoI rate, EEE
  const ppfAnnualDeposit = Math.min(cfg.ownContrib, PPF_ANNUAL_CAP);
  const ppfExcessIgnored = Math.max(0, cfg.ownContrib - PPF_ANNUAL_CAP);

  // NPS contributions: own + employer 80CCD(2) (% of Basic + DA)
  const npsEmpDeposit = Math.round(cfg.basicDa * (cfg.empPct / 100));
  const npsAnnualDeposit = cfg.ownContrib + npsEmpDeposit;

  // Annual income tax deduction computation
  let ppfDeductible = 0;
  let npsOwn80CCD1 = 0;
  let npsOwn80CCD1B = 0;
  let npsEmp80CCD2 = 0;

  if (cfg.regime === 'new') {
    // New Tax Regime (FY 2025-26): 80C and 80CCD(1B) disallowed; 80CCD(2) up to 14% allowed
    const empCap = Math.round(cfg.basicDa * (NPS_80CCD2_CAP_NEW / 100));
    npsEmp80CCD2 = Math.min(npsEmpDeposit, empCap);
  } else {
    // Old Tax Regime: 80C (Rs 1.5L shared), 80CCD(1B) (Rs 50k exclusive), 80CCD(2) (10% private)
    const rem80C = Math.max(0, SEC_80C_CAP - cfg.used80C);
    ppfDeductible = Math.min(ppfAnnualDeposit, rem80C);
    npsOwn80CCD1 = Math.min(cfg.ownContrib, rem80C);
    npsOwn80CCD1B = Math.min(Math.max(0, cfg.ownContrib - npsOwn80CCD1), NPS_80CCD1B_CAP);
    const empCap = Math.round(cfg.basicDa * (NPS_80CCD2_CAP_OLD / 100));
    npsEmp80CCD2 = Math.min(npsEmpDeposit, empCap);
  }

  const ppfAnnualTaxSaved = Math.round(ppfDeductible * effRate);
  const npsDeductible = npsOwn80CCD1 + npsOwn80CCD1B + npsEmp80CCD2;
  const npsAnnualTaxSaved = Math.round(npsDeductible * effRate);

  // Year-by-year compounding (annual compounding at start-of-year contribution)
  const series = [];
  let ppfBal = 0;
  let npsBal = 0;
  const ppfMult = 1 + PPF_RATE / 100;
  const npsMult = 1 + cfg.npsRate / 100;

  for (let y = 1; y <= cfg.years; y++) {
    ppfBal = (ppfBal + ppfAnnualDeposit) * ppfMult;
    npsBal = (npsBal + npsAnnualDeposit) * npsMult;

    const ppfCorpus = Math.round(ppfBal);
    const npsCorpus = Math.round(npsBal);
    const npsLumpSum60 = Math.round(npsCorpus * NPS_LUMPSUM_RATIO);
    const npsAnnuity40 = npsCorpus - npsLumpSum60;
    const npsMonthlyPension = Math.round((npsAnnuity40 * (cfg.annuityRate / 100)) / 12);

    series.push({
      year: y,
      ppfInvested: ppfAnnualDeposit * y,
      ppfCorpus,
      ppfTaxSavedCum: ppfAnnualTaxSaved * y,
      npsInvested: npsAnnualDeposit * y,
      npsCorpus,
      npsLumpSum60,
      npsAnnuity40,
      npsMonthlyPension,
      npsTaxSavedCum: npsAnnualTaxSaved * y
    });
  }

  const finalPoint = series[series.length - 1];
  const inspectedPoint = series[cfg.inspectYear - 1] || finalPoint;
  const corpusDiff = finalPoint.npsCorpus - finalPoint.ppfCorpus;
  const winner = corpusDiff > 0 ? 'nps' : corpusDiff < 0 ? 'ppf' : 'tie';

  return {
    config: cfg,
    effRate,
    ppfAnnualDeposit,
    ppfExcessIgnored,
    npsEmpDeposit,
    npsAnnualDeposit,
    ppfDeductible,
    npsOwn80CCD1,
    npsOwn80CCD1B,
    npsEmp80CCD2,
    npsDeductible,
    ppfAnnualTaxSaved,
    npsAnnualTaxSaved,
    series,
    finalPoint,
    inspectedPoint,
    corpusDiff,
    winner
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    PPF_RATE,
    PPF_ANNUAL_CAP,
    SEC_80C_CAP,
    NPS_80CCD1B_CAP,
    NPS_80CCD2_CAP_NEW,
    NPS_80CCD2_CAP_OLD,
    NPS_LUMPSUM_RATIO,
    NPS_ANNUITY_RATIO,
    normalizeConfig,
    computeComparison
  };
}
