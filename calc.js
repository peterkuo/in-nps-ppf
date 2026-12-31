'use strict';

// Single-engine India PPF vs NPS Retirement & Tax Savings wrapper (FY 2025-26 / 2026-27).
// All statutory constants and exact BigInt formulas are sourced from:
//   tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js
// Zero duplicated calculation logic remains in calc.js.

const _inNpsPpfCK = (typeof module !== 'undefined' && module.exports)
  ? require('./calc-kit.js')
  : globalThis.CalculatorKit;
const _inNpsPpfDESC = (typeof module !== 'undefined' && module.exports)
  ? require('./calc-descriptor.js')
  : globalThis.CalculatorDescriptor;

if (!_inNpsPpfCK || !_inNpsPpfDESC) {
  throw new Error('in-nps-ppf: calc-kit.js and calc-descriptor.js must load before calc.js');
}

const _inNpsPpfEngine = _inNpsPpfCK.createCalculatorEngine(_inNpsPpfDESC);
const _inNpsPpfParams = _inNpsPpfDESC.params[_inNpsPpfDESC.ruleSets[0].paramsRef];

const LAW_META = Object.freeze({
  ruleSetId: _inNpsPpfDESC.ruleSets[0].id,
  region: _inNpsPpfDESC.LAW_META.region,
  taxYear: _inNpsPpfDESC.LAW_META.taxYear,
  effectiveFrom: _inNpsPpfDESC.LAW_META.effectiveFrom,
  effectiveTo: _inNpsPpfDESC.LAW_META.effectiveTo,
  reviewDue: _inNpsPpfDESC.LAW_META.reviewDue,
  authority: _inNpsPpfDESC.LAW_META.authority,
  officialUrl: _inNpsPpfDESC.LAW_META.officialUrl,
  currency: _inNpsPpfDESC.format.currency,
  timeZone: _inNpsPpfDESC.LAW_META.timeZone
});

const STORAGE_KEYS = Object.freeze({
  language: 'in-nps-ppf.language',
  stateV1: 'in-nps-ppf.state.v1',
  stateV2: 'in-nps-ppf.state.v2'
});

const PPF_RATE = Number(_inNpsPpfParams.ppfRateNum) / 10;
const PPF_ANNUAL_CAP = Number(_inNpsPpfParams.ppfAnnualCapInr);
const SEC_80C_CAP = Number(_inNpsPpfParams.sec80cCapInr);
const NPS_80CCD1B_CAP = Number(_inNpsPpfParams.nps80ccd1bCapInr);
const NPS_80CCD2_CAP_NEW = Number(_inNpsPpfParams.nps80ccd2CapNewPct);
const NPS_80CCD2_CAP_OLD = Number(_inNpsPpfParams.nps80ccd2CapOldPct);
const NPS_LUMPSUM_RATIO = Number(_inNpsPpfParams.npsLumpSumPct) / 100;
const NPS_ANNUITY_RATIO = 1 - NPS_LUMPSUM_RATIO;

const DEFAULT_EVAL_DATE = '2026-06-01';
const VALID_SLABS = Object.freeze([0, 5, 10, 15, 20, 30]);
const VALID_EMP_PCT = Object.freeze([0, 10, 14]);
const VALID_YEARS = Object.freeze([15, 20, 25, 30]);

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

function _toEngineInput(cfg, inspectYearOverride) {
  return {
    regime: cfg.regime,
    slabPct: String(cfg.slabPct),
    ownContrib: String(cfg.ownContrib),
    empPct: String(cfg.empPct),
    basicDa: String(cfg.basicDa),
    years: String(cfg.years),
    inspectYear: String(inspectYearOverride ?? cfg.inspectYear),
    npsRate: cfg.npsRate.toFixed(1),
    annuityRate: cfg.annuityRate.toFixed(1),
    used80C: String(cfg.used80C),
    includeCess: cfg.includeCess
  };
}

function _bigToNum(v) {
  return typeof v === 'bigint' ? Number(v) : Number(v);
}

function _seriesPointFromOutputs(year, out) {
  return {
    year,
    ppfInvested: _bigToNum(out.inspPpfInvested),
    ppfCorpus: _bigToNum(out.inspPpfCorpus),
    ppfTaxSavedCum: _bigToNum(out.inspPpfTaxSavedCum),
    npsInvested: _bigToNum(out.inspNpsInvested),
    npsCorpus: _bigToNum(out.inspNpsCorpus),
    npsLumpSum60: _bigToNum(out.inspNpsLumpSum60),
    npsAnnuity40: _bigToNum(out.inspNpsAnnuity40),
    npsMonthlyPension: _bigToNum(out.inspNpsMonthlyPension),
    npsTaxSavedCum: _bigToNum(out.inspNpsTaxSavedCum)
  };
}

function checkReviewStatus(now = new Date()) {
  return _inNpsPpfCK.checkLawReviewDue(LAW_META, now);
}

function evaluateRaw(input, options = {}) {
  const evalDate = options.evaluationDate !== undefined ? options.evaluationDate : DEFAULT_EVAL_DATE;
  return _inNpsPpfEngine.evaluate(input, { evaluationDate: evalDate, now: options.now || new Date() });
}

let _lastSeriesKey = '';
let _lastSeries = null;

function computeComparison(input = {}, options = {}) {
  const cfg = normalizeConfig(input);
  const evalDate = options.evaluationDate !== undefined ? options.evaluationDate : DEFAULT_EVAL_DATE;
  const now = options.now || new Date();

  const mainRes = _inNpsPpfEngine.evaluate(_toEngineInput(cfg, cfg.inspectYear), { evaluationDate: evalDate, now });
  if (!mainRes.actionsAllowed || !mainRes.snapshot) {
    throw new Error('in-nps-ppf engine evaluation failed: ' + (mainRes.reason || 'invalid'));
  }

  const out = mainRes.snapshot.outputs;
  const seriesKey = [
    evalDate, cfg.regime, cfg.slabPct, cfg.ownContrib, cfg.empPct,
    cfg.basicDa, cfg.years, cfg.npsRate.toFixed(1), cfg.annuityRate.toFixed(1),
    cfg.used80C, cfg.includeCess ? 1 : 0
  ].join('|');

  let series;
  if (_lastSeriesKey === seriesKey && Array.isArray(_lastSeries) && _lastSeries.length === cfg.years) {
    series = _lastSeries;
  } else {
    series = [];
    for (let y = 1; y <= cfg.years; y++) {
      const yrOut = y === cfg.inspectYear
        ? out
        : _inNpsPpfEngine.evaluate(_toEngineInput(cfg, y), { evaluationDate: evalDate, now }).snapshot.outputs;
      series.push(_seriesPointFromOutputs(y, yrOut));
    }
    _lastSeriesKey = seriesKey;
    _lastSeries = series;
  }

  const finalPoint = series[series.length - 1];
  const inspectedPoint = series[cfg.inspectYear - 1] || finalPoint;

  return {
    config: cfg,
    ruleSetId: mainRes.snapshot.ruleSetId,
    evaluationDate: mainRes.snapshot.evaluationDate,
    reviewNotice: mainRes.snapshot.reviewNotice,
    effRate: _bigToNum(out.effRateBps10) / 10000,
    ppfAnnualDeposit: _bigToNum(out.ppfAnnualDeposit),
    ppfExcessIgnored: _bigToNum(out.ppfExcessIgnored),
    npsEmpDeposit: _bigToNum(out.npsEmpDeposit),
    npsAnnualDeposit: _bigToNum(out.npsAnnualDeposit),
    ppfDeductible: _bigToNum(out.ppfDeductible),
    npsOwn80CCD1: _bigToNum(out.npsOwn80CCD1),
    npsOwn80CCD1B: _bigToNum(out.npsOwn80CCD1B),
    npsEmp80CCD2: _bigToNum(out.npsEmp80CCD2),
    npsDeductible: _bigToNum(out.npsDeductible),
    sec80Ccd1bCapInr: _bigToNum(out.sec80Ccd1bCapInr),
    sec80Ccd2CapPaise: _bigToNum(out.sec80Ccd2CapPaise),
    ppfMaturityPaise: _bigToNum(out.ppfMaturityPaise),
    ppfAnnualTaxSaved: _bigToNum(out.ppfAnnualTaxSaved),
    npsAnnualTaxSaved: _bigToNum(out.npsAnnualTaxSaved),
    series,
    finalPoint,
    inspectedPoint,
    corpusDiff: _bigToNum(out.corpusDiff),
    winner: String(out.winnerCode)
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LAW_META,
    STORAGE_KEYS,
    PPF_RATE,
    PPF_ANNUAL_CAP,
    SEC_80C_CAP,
    NPS_80CCD1B_CAP,
    NPS_80CCD2_CAP_NEW,
    NPS_80CCD2_CAP_OLD,
    NPS_LUMPSUM_RATIO,
    NPS_ANNUITY_RATIO,
    normalizeConfig,
    computeComparison,
    evaluateRaw,
    checkReviewStatus
  };
}
