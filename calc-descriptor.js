'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "in-nps-ppf",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D",
    "E"
  ],
  "LAW_META": {
    "region": "IN",
    "jurisdiction": "IN",
    "taxYear": 2026,
    "effectiveFrom": "2025-04-01",
    "effectiveTo": "2027-03-31",
    "reviewDue": "2027-04-01",
    "authority": "Ministry of Finance India (DEA) / Income Tax Department of India / PFRDA",
    "officialUrl": "https://www.incometaxindia.gov.in/",
    "checkedAt": "2026-12-31",
    "timeZone": "Asia/Kolkata",
    "sources": [
      "S1: Ministry of Finance India (DEA) — Public Provident Fund (PPF) Scheme 2019 (7.1% p.a. annual compounding, INR 1,50,000/yr cap, 15-year maturity, EEE): https://dea.gov.in/",
      "S2: Income Tax Department of India — NPS Section 80CCD(1B) INR 50,000 (Old Regime) & Section 80CCD(2) 14% Basic+DA (New Regime) / 10% private (Old Regime): https://www.incometaxindia.gov.in/"
    ],
    "exclusions": [
      "Excludes HRA, LTA, Section 24(b) home loan interest, surcharge above INR 50L, and post-retirement income tax on NPS monthly annuity payouts",
      "Combined employer EPF + NPS + superannuation tax-free cap of INR 7.5 lakh u/s 17(2)(vii) is disclosed in Help rules rather than computed without EPF input"
    ],
    "assumptions": [
      "Annual start-of-year contribution compounding (PPF fixed at 7.1% p.a.; NPS user-selected 6.0%-14.0% p.a.)",
      "Exact BigInt rational-precision annuity-due factor (10^30 scale) rounded half-up to paise (statutory PPF check) and integer INR (UI corpus and tax cards)"
    ]
  },
  "ruleSets": [
    {
      "id": "in-nps-ppf-fy2025-27",
      "from": "2025-04-01",
      "toExclusive": "2027-04-01",
      "paramsRef": "in2025_27"
    }
  ],
  "format": {
    "currency": "INR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "regime",
      "type": "enum",
      "options": [
        "new",
        "old"
      ],
      "default": "new",
      "privacy": "private",
      "required": true
    },
    {
      "id": "slabPct",
      "type": "enum",
      "options": [
        "0",
        "5",
        "10",
        "15",
        "20",
        "30"
      ],
      "default": "30",
      "privacy": "private",
      "required": true
    },
    {
      "id": "ownContrib",
      "type": "integer",
      "min": "0",
      "max": "500000",
      "default": "150000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "empPct",
      "type": "enum",
      "options": [
        "0",
        "10",
        "14"
      ],
      "default": "14",
      "privacy": "private",
      "required": true
    },
    {
      "id": "basicDa",
      "type": "integer",
      "min": "0",
      "max": "10000000",
      "default": "1200000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "years",
      "type": "integer",
      "min": "15",
      "max": "50",
      "default": "15",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "inspectYear",
      "type": "integer",
      "min": "1",
      "max": "50",
      "default": "15",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "npsRate",
      "type": "decimal",
      "scale": 1,
      "min": "60",
      "max": "140",
      "default": "10.0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "annuityRate",
      "type": "decimal",
      "scale": 1,
      "min": "40",
      "max": "90",
      "default": "6.0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "used80C",
      "type": "integer",
      "min": "0",
      "max": "150000",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "includeCess",
      "type": "boolean",
      "default": true,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "in2025_27": {
      "ppfAnnualCapInr": "150000",
      "sec80cCapInr": "150000",
      "nps80ccd1bCapInr": "50000",
      "nps80ccd2CapNewPct": "14",
      "nps80ccd2CapOldPct": "10",
      "npsLumpSumPct": "60",
      "cessMultPct": "104",
      "baseMultPct": "100",
      "ppfRateNum": "71",
      "ppfRatePlus1000": "1071",
      "scale": "1000000000000000000000000000000",
      "scalePerThousand": "1000000000000000000000000000",
      "ppfP1": "1071000000000000000000000000000",
      "maxOwnContribInr": "500000",
      "maxBasicDaInr": "10000000",
      "minYears": "15",
      "maxYears": "50",
      "minNpsRateTenths": "60",
      "maxNpsRateTenths": "140",
      "minAnnuityRateTenths": "40",
      "maxAnnuityRateTenths": "90",
      "slabTable": {
        "0": {
          "val": "0"
        },
        "5": {
          "val": "5"
        },
        "10": {
          "val": "10"
        },
        "15": {
          "val": "15"
        },
        "20": {
          "val": "20"
        },
        "30": {
          "val": "30"
        }
      },
      "empPctTable": {
        "0": {
          "val": "0"
        },
        "10": {
          "val": "10"
        },
        "14": {
          "val": "14"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedOwnContrib",
      "op": "round.clamp",
      "args": [
        "$in.ownContrib"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxOwnContribInr",
      "errorField": "ownContrib"
    },
    {
      "id": "checkedBasicDa",
      "op": "round.clamp",
      "args": [
        "$in.basicDa"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxBasicDaInr",
      "errorField": "basicDa"
    },
    {
      "id": "checkedYears",
      "op": "round.clamp",
      "args": [
        "$in.years"
      ],
      "hardMin": "$p.minYears",
      "hardMax": "$p.maxYears",
      "errorField": "years"
    },
    {
      "id": "checkedInspectYear",
      "op": "round.clamp",
      "args": [
        "$in.inspectYear"
      ],
      "hardMin": {
        "int": "1"
      },
      "hardMax": "$n.checkedYears",
      "errorField": "inspectYear"
    },
    {
      "id": "checkedNpsRateTenths",
      "op": "round.clamp",
      "args": [
        "$in.npsRate"
      ],
      "hardMin": "$p.minNpsRateTenths",
      "hardMax": "$p.maxNpsRateTenths",
      "errorField": "npsRate"
    },
    {
      "id": "checkedAnnuityRateTenths",
      "op": "round.clamp",
      "args": [
        "$in.annuityRate"
      ],
      "hardMin": "$p.minAnnuityRateTenths",
      "hardMax": "$p.maxAnnuityRateTenths",
      "errorField": "annuityRate"
    },
    {
      "id": "checkedUsed80C",
      "op": "round.clamp",
      "args": [
        "$in.used80C"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.sec80cCapInr",
      "errorField": "used80C"
    },
    {
      "id": "isOldRegime",
      "op": "logic.eq",
      "args": [
        "$in.regime",
        {
          "literal": "old"
        }
      ]
    },
    {
      "id": "slabPctNum",
      "op": "lookup.exact",
      "args": [
        "$p.slabTable",
        "$in.slabPct"
      ],
      "field": "val"
    },
    {
      "id": "empPctNum",
      "op": "lookup.exact",
      "args": [
        "$p.empPctTable",
        "$in.empPct"
      ],
      "field": "val"
    },
    {
      "id": "cessMult",
      "op": "logic.if",
      "args": [
        "$in.includeCess",
        "$p.cessMultPct",
        "$p.baseMultPct"
      ]
    },
    {
      "id": "effRateBps10",
      "op": "math.mul",
      "args": [
        "$n.slabPctNum",
        "$n.cessMult"
      ]
    },
    {
      "id": "ppfAnnualDeposit",
      "op": "math.min",
      "args": [
        "$n.checkedOwnContrib",
        "$p.ppfAnnualCapInr"
      ]
    },
    {
      "id": "rawPpfExcess",
      "op": "math.sub",
      "args": [
        "$n.checkedOwnContrib",
        "$p.ppfAnnualCapInr"
      ]
    },
    {
      "id": "ppfExcessIgnored",
      "op": "math.max",
      "args": [
        "$n.rawPpfExcess",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "npsEmpDeposit",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedBasicDa",
        "$n.empPctNum",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsAnnualDeposit",
      "op": "math.add",
      "args": [
        "$n.checkedOwnContrib",
        "$n.npsEmpDeposit"
      ]
    },
    {
      "id": "empCapPct",
      "op": "logic.if",
      "args": [
        "$n.isOldRegime",
        "$p.nps80ccd2CapOldPct",
        "$p.nps80ccd2CapNewPct"
      ]
    },
    {
      "id": "sec80Ccd2CapPaise",
      "op": "math.mul",
      "args": [
        "$n.checkedBasicDa",
        "$n.empCapPct"
      ]
    },
    {
      "id": "npsEmp80CCD2Cap",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedBasicDa",
        "$n.empCapPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsEmp80CCD2",
      "op": "math.min",
      "args": [
        "$n.npsEmpDeposit",
        "$n.npsEmp80CCD2Cap"
      ]
    },
    {
      "id": "rem80C",
      "op": "math.sub",
      "args": [
        "$p.sec80cCapInr",
        "$n.checkedUsed80C"
      ]
    },
    {
      "id": "oldPpfDeductible",
      "op": "math.min",
      "args": [
        "$n.ppfAnnualDeposit",
        "$n.rem80C"
      ]
    },
    {
      "id": "ppfDeductible",
      "op": "logic.if",
      "args": [
        "$n.isOldRegime",
        "$n.oldPpfDeductible",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "oldNps80CCD1",
      "op": "math.min",
      "args": [
        "$n.checkedOwnContrib",
        "$n.rem80C"
      ]
    },
    {
      "id": "npsOwn80CCD1",
      "op": "logic.if",
      "args": [
        "$n.isOldRegime",
        "$n.oldNps80CCD1",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "oldNpsExcessOwn",
      "op": "math.sub",
      "args": [
        "$n.checkedOwnContrib",
        "$n.oldNps80CCD1"
      ]
    },
    {
      "id": "oldNps80CCD1B",
      "op": "math.min",
      "args": [
        "$n.oldNpsExcessOwn",
        "$p.nps80ccd1bCapInr"
      ]
    },
    {
      "id": "npsOwn80CCD1B",
      "op": "logic.if",
      "args": [
        "$n.isOldRegime",
        "$n.oldNps80CCD1B",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "sec80Ccd1bCapInr",
      "op": "logic.if",
      "args": [
        "$n.isOldRegime",
        "$p.nps80ccd1bCapInr",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "npsOwnDeductible",
      "op": "math.add",
      "args": [
        "$n.npsOwn80CCD1",
        "$n.npsOwn80CCD1B"
      ]
    },
    {
      "id": "npsDeductible",
      "op": "math.add",
      "args": [
        "$n.npsOwnDeductible",
        "$n.npsEmp80CCD2"
      ]
    },
    {
      "id": "ppfAnnualTaxSaved",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfDeductible",
        "$n.effRateBps10",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsAnnualTaxSaved",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsDeductible",
        "$n.effRateBps10",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfP1",
      "op": "math.add",
      "args": [
        "$p.ppfP1",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "ppfP2",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfP1",
        "$n.ppfP1",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfP4",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfP2",
        "$n.ppfP2",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfP8",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfP4",
        "$n.ppfP4",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfP16",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfP8",
        "$n.ppfP8",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfP32",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfP16",
        "$n.ppfP16",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsRateScaled",
      "op": "math.mul",
      "args": [
        "$n.checkedNpsRateTenths",
        "$p.scalePerThousand"
      ]
    },
    {
      "id": "npsP1",
      "op": "math.add",
      "args": [
        "$p.scale",
        "$n.npsRateScaled"
      ]
    },
    {
      "id": "npsP2",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsP1",
        "$n.npsP1",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsP4",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsP2",
        "$n.npsP2",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsP8",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsP4",
        "$n.npsP4",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsP16",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsP8",
        "$n.npsP8",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsP32",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsP16",
        "$n.npsP16",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfFvDen",
      "op": "math.mul",
      "args": [
        "$p.ppfRateNum",
        "$p.scale"
      ]
    },
    {
      "id": "npsRatePlus1000",
      "op": "math.add",
      "args": [
        {
          "int": "1000"
        },
        "$n.checkedNpsRateTenths"
      ]
    },
    {
      "id": "npsFvDen",
      "op": "math.mul",
      "args": [
        "$n.checkedNpsRateTenths",
        "$p.scale"
      ]
    },
    {
      "id": "yrQ1",
      "op": "math.divRound",
      "args": [
        "$n.checkedYears",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "yrT1",
      "op": "math.mul",
      "args": [
        "$n.yrQ1",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "yrB0",
      "op": "math.sub",
      "args": [
        "$n.checkedYears",
        "$n.yrT1"
      ]
    },
    {
      "id": "yrQ2",
      "op": "math.divRound",
      "args": [
        "$n.yrQ1",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "yrT2",
      "op": "math.mul",
      "args": [
        "$n.yrQ2",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "yrB1",
      "op": "math.sub",
      "args": [
        "$n.yrQ1",
        "$n.yrT2"
      ]
    },
    {
      "id": "yrQ3",
      "op": "math.divRound",
      "args": [
        "$n.yrQ2",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "yrT3",
      "op": "math.mul",
      "args": [
        "$n.yrQ3",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "yrB2",
      "op": "math.sub",
      "args": [
        "$n.yrQ2",
        "$n.yrT3"
      ]
    },
    {
      "id": "yrQ4",
      "op": "math.divRound",
      "args": [
        "$n.yrQ3",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "yrT4",
      "op": "math.mul",
      "args": [
        "$n.yrQ4",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "yrB3",
      "op": "math.sub",
      "args": [
        "$n.yrQ3",
        "$n.yrT4"
      ]
    },
    {
      "id": "yrQ5",
      "op": "math.divRound",
      "args": [
        "$n.yrQ4",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "yrT5",
      "op": "math.mul",
      "args": [
        "$n.yrQ5",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "yrB4",
      "op": "math.sub",
      "args": [
        "$n.yrQ4",
        "$n.yrT5"
      ]
    },
    {
      "id": "yrB5",
      "op": "math.add",
      "args": [
        "$n.yrQ5",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "iyQ1",
      "op": "math.divRound",
      "args": [
        "$n.checkedInspectYear",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "iyT1",
      "op": "math.mul",
      "args": [
        "$n.iyQ1",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "iyB0",
      "op": "math.sub",
      "args": [
        "$n.checkedInspectYear",
        "$n.iyT1"
      ]
    },
    {
      "id": "iyQ2",
      "op": "math.divRound",
      "args": [
        "$n.iyQ1",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "iyT2",
      "op": "math.mul",
      "args": [
        "$n.iyQ2",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "iyB1",
      "op": "math.sub",
      "args": [
        "$n.iyQ1",
        "$n.iyT2"
      ]
    },
    {
      "id": "iyQ3",
      "op": "math.divRound",
      "args": [
        "$n.iyQ2",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "iyT3",
      "op": "math.mul",
      "args": [
        "$n.iyQ3",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "iyB2",
      "op": "math.sub",
      "args": [
        "$n.iyQ2",
        "$n.iyT3"
      ]
    },
    {
      "id": "iyQ4",
      "op": "math.divRound",
      "args": [
        "$n.iyQ3",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "iyT4",
      "op": "math.mul",
      "args": [
        "$n.iyQ4",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "iyB3",
      "op": "math.sub",
      "args": [
        "$n.iyQ3",
        "$n.iyT4"
      ]
    },
    {
      "id": "iyQ5",
      "op": "math.divRound",
      "args": [
        "$n.iyQ4",
        {
          "int": "2"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "iyT5",
      "op": "math.mul",
      "args": [
        "$n.iyQ5",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "iyB4",
      "op": "math.sub",
      "args": [
        "$n.iyQ4",
        "$n.iyT5"
      ]
    },
    {
      "id": "iyB5",
      "op": "math.add",
      "args": [
        "$n.iyQ5",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "ppfYrIsB0",
      "op": "logic.eq",
      "args": [
        "$n.yrB0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfYrAcc0",
      "op": "logic.if",
      "args": [
        "$n.ppfYrIsB0",
        "$n.ppfP1",
        "$p.scale"
      ]
    },
    {
      "id": "ppfYrIsB1",
      "op": "logic.eq",
      "args": [
        "$n.yrB1",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfYrMul1",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfYrAcc0",
        "$n.ppfP2",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfYrAcc1",
      "op": "logic.if",
      "args": [
        "$n.ppfYrIsB1",
        "$n.ppfYrMul1",
        "$n.ppfYrAcc0"
      ]
    },
    {
      "id": "ppfYrIsB2",
      "op": "logic.eq",
      "args": [
        "$n.yrB2",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfYrMul2",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfYrAcc1",
        "$n.ppfP4",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfYrAcc2",
      "op": "logic.if",
      "args": [
        "$n.ppfYrIsB2",
        "$n.ppfYrMul2",
        "$n.ppfYrAcc1"
      ]
    },
    {
      "id": "ppfYrIsB3",
      "op": "logic.eq",
      "args": [
        "$n.yrB3",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfYrMul3",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfYrAcc2",
        "$n.ppfP8",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfYrAcc3",
      "op": "logic.if",
      "args": [
        "$n.ppfYrIsB3",
        "$n.ppfYrMul3",
        "$n.ppfYrAcc2"
      ]
    },
    {
      "id": "ppfYrIsB4",
      "op": "logic.eq",
      "args": [
        "$n.yrB4",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfYrMul4",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfYrAcc3",
        "$n.ppfP16",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfYrAcc4",
      "op": "logic.if",
      "args": [
        "$n.ppfYrIsB4",
        "$n.ppfYrMul4",
        "$n.ppfYrAcc3"
      ]
    },
    {
      "id": "ppfYrIsB5",
      "op": "logic.eq",
      "args": [
        "$n.yrB5",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfYrMul5",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfYrAcc4",
        "$n.ppfP32",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfYrAcc5",
      "op": "logic.if",
      "args": [
        "$n.ppfYrIsB5",
        "$n.ppfYrMul5",
        "$n.ppfYrAcc4"
      ]
    },
    {
      "id": "npsYrIsB0",
      "op": "logic.eq",
      "args": [
        "$n.yrB0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsYrAcc0",
      "op": "logic.if",
      "args": [
        "$n.npsYrIsB0",
        "$n.npsP1",
        "$p.scale"
      ]
    },
    {
      "id": "npsYrIsB1",
      "op": "logic.eq",
      "args": [
        "$n.yrB1",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsYrMul1",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsYrAcc0",
        "$n.npsP2",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsYrAcc1",
      "op": "logic.if",
      "args": [
        "$n.npsYrIsB1",
        "$n.npsYrMul1",
        "$n.npsYrAcc0"
      ]
    },
    {
      "id": "npsYrIsB2",
      "op": "logic.eq",
      "args": [
        "$n.yrB2",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsYrMul2",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsYrAcc1",
        "$n.npsP4",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsYrAcc2",
      "op": "logic.if",
      "args": [
        "$n.npsYrIsB2",
        "$n.npsYrMul2",
        "$n.npsYrAcc1"
      ]
    },
    {
      "id": "npsYrIsB3",
      "op": "logic.eq",
      "args": [
        "$n.yrB3",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsYrMul3",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsYrAcc2",
        "$n.npsP8",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsYrAcc3",
      "op": "logic.if",
      "args": [
        "$n.npsYrIsB3",
        "$n.npsYrMul3",
        "$n.npsYrAcc2"
      ]
    },
    {
      "id": "npsYrIsB4",
      "op": "logic.eq",
      "args": [
        "$n.yrB4",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsYrMul4",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsYrAcc3",
        "$n.npsP16",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsYrAcc4",
      "op": "logic.if",
      "args": [
        "$n.npsYrIsB4",
        "$n.npsYrMul4",
        "$n.npsYrAcc3"
      ]
    },
    {
      "id": "npsYrIsB5",
      "op": "logic.eq",
      "args": [
        "$n.yrB5",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsYrMul5",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsYrAcc4",
        "$n.npsP32",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsYrAcc5",
      "op": "logic.if",
      "args": [
        "$n.npsYrIsB5",
        "$n.npsYrMul5",
        "$n.npsYrAcc4"
      ]
    },
    {
      "id": "ppfYrMinus1",
      "op": "math.sub",
      "args": [
        "$n.ppfYrAcc5",
        "$p.scale"
      ]
    },
    {
      "id": "ppfYrNum",
      "op": "math.mul",
      "args": [
        "$n.ppfYrMinus1",
        "$p.ppfRatePlus1000"
      ]
    },
    {
      "id": "ppfDepositPaise",
      "op": "math.mul",
      "args": [
        "$n.ppfAnnualDeposit",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "ppfMaturityPaise",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfDepositPaise",
        "$n.ppfYrNum",
        "$n.ppfFvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfCorpus",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfAnnualDeposit",
        "$n.ppfYrNum",
        "$n.ppfFvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsYrMinus1",
      "op": "math.sub",
      "args": [
        "$n.npsYrAcc5",
        "$p.scale"
      ]
    },
    {
      "id": "npsYrNum",
      "op": "math.mul",
      "args": [
        "$n.npsYrMinus1",
        "$n.npsRatePlus1000"
      ]
    },
    {
      "id": "npsCorpus",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsAnnualDeposit",
        "$n.npsYrNum",
        "$n.npsFvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsLumpSum60",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsCorpus",
        "$p.npsLumpSumPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsAnnuity40",
      "op": "math.sub",
      "args": [
        "$n.npsCorpus",
        "$n.npsLumpSum60"
      ]
    },
    {
      "id": "npsMonthlyPension",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsAnnuity40",
        "$n.checkedAnnuityRateTenths",
        {
          "int": "12000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfTaxSavedTotal",
      "op": "math.mul",
      "args": [
        "$n.ppfAnnualTaxSaved",
        "$n.checkedYears"
      ]
    },
    {
      "id": "npsTaxSavedTotal",
      "op": "math.mul",
      "args": [
        "$n.npsAnnualTaxSaved",
        "$n.checkedYears"
      ]
    },
    {
      "id": "corpusDiff",
      "op": "math.sub",
      "args": [
        "$n.npsCorpus",
        "$n.ppfCorpus"
      ]
    },
    {
      "id": "isNpsAhead",
      "op": "logic.gt",
      "args": [
        "$n.corpusDiff",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isPpfAhead",
      "op": "logic.lt",
      "args": [
        "$n.corpusDiff",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "winnerNotNps",
      "op": "logic.if",
      "args": [
        "$n.isPpfAhead",
        {
          "literal": "ppf"
        },
        {
          "literal": "tie"
        }
      ]
    },
    {
      "id": "winnerCode",
      "op": "logic.if",
      "args": [
        "$n.isNpsAhead",
        {
          "literal": "nps"
        },
        "$n.winnerNotNps"
      ]
    },
    {
      "id": "ppfIyIsB0",
      "op": "logic.eq",
      "args": [
        "$n.iyB0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfIyAcc0",
      "op": "logic.if",
      "args": [
        "$n.ppfIyIsB0",
        "$n.ppfP1",
        "$p.scale"
      ]
    },
    {
      "id": "ppfIyIsB1",
      "op": "logic.eq",
      "args": [
        "$n.iyB1",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfIyMul1",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfIyAcc0",
        "$n.ppfP2",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfIyAcc1",
      "op": "logic.if",
      "args": [
        "$n.ppfIyIsB1",
        "$n.ppfIyMul1",
        "$n.ppfIyAcc0"
      ]
    },
    {
      "id": "ppfIyIsB2",
      "op": "logic.eq",
      "args": [
        "$n.iyB2",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfIyMul2",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfIyAcc1",
        "$n.ppfP4",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfIyAcc2",
      "op": "logic.if",
      "args": [
        "$n.ppfIyIsB2",
        "$n.ppfIyMul2",
        "$n.ppfIyAcc1"
      ]
    },
    {
      "id": "ppfIyIsB3",
      "op": "logic.eq",
      "args": [
        "$n.iyB3",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfIyMul3",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfIyAcc2",
        "$n.ppfP8",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfIyAcc3",
      "op": "logic.if",
      "args": [
        "$n.ppfIyIsB3",
        "$n.ppfIyMul3",
        "$n.ppfIyAcc2"
      ]
    },
    {
      "id": "ppfIyIsB4",
      "op": "logic.eq",
      "args": [
        "$n.iyB4",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfIyMul4",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfIyAcc3",
        "$n.ppfP16",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfIyAcc4",
      "op": "logic.if",
      "args": [
        "$n.ppfIyIsB4",
        "$n.ppfIyMul4",
        "$n.ppfIyAcc3"
      ]
    },
    {
      "id": "ppfIyIsB5",
      "op": "logic.eq",
      "args": [
        "$n.iyB5",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "ppfIyMul5",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfIyAcc4",
        "$n.ppfP32",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "ppfIyAcc5",
      "op": "logic.if",
      "args": [
        "$n.ppfIyIsB5",
        "$n.ppfIyMul5",
        "$n.ppfIyAcc4"
      ]
    },
    {
      "id": "npsIyIsB0",
      "op": "logic.eq",
      "args": [
        "$n.iyB0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsIyAcc0",
      "op": "logic.if",
      "args": [
        "$n.npsIyIsB0",
        "$n.npsP1",
        "$p.scale"
      ]
    },
    {
      "id": "npsIyIsB1",
      "op": "logic.eq",
      "args": [
        "$n.iyB1",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsIyMul1",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsIyAcc0",
        "$n.npsP2",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsIyAcc1",
      "op": "logic.if",
      "args": [
        "$n.npsIyIsB1",
        "$n.npsIyMul1",
        "$n.npsIyAcc0"
      ]
    },
    {
      "id": "npsIyIsB2",
      "op": "logic.eq",
      "args": [
        "$n.iyB2",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsIyMul2",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsIyAcc1",
        "$n.npsP4",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsIyAcc2",
      "op": "logic.if",
      "args": [
        "$n.npsIyIsB2",
        "$n.npsIyMul2",
        "$n.npsIyAcc1"
      ]
    },
    {
      "id": "npsIyIsB3",
      "op": "logic.eq",
      "args": [
        "$n.iyB3",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsIyMul3",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsIyAcc2",
        "$n.npsP8",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsIyAcc3",
      "op": "logic.if",
      "args": [
        "$n.npsIyIsB3",
        "$n.npsIyMul3",
        "$n.npsIyAcc2"
      ]
    },
    {
      "id": "npsIyIsB4",
      "op": "logic.eq",
      "args": [
        "$n.iyB4",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsIyMul4",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsIyAcc3",
        "$n.npsP16",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsIyAcc4",
      "op": "logic.if",
      "args": [
        "$n.npsIyIsB4",
        "$n.npsIyMul4",
        "$n.npsIyAcc3"
      ]
    },
    {
      "id": "npsIyIsB5",
      "op": "logic.eq",
      "args": [
        "$n.iyB5",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "npsIyMul5",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsIyAcc4",
        "$n.npsP32",
        "$p.scale"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "npsIyAcc5",
      "op": "logic.if",
      "args": [
        "$n.npsIyIsB5",
        "$n.npsIyMul5",
        "$n.npsIyAcc4"
      ]
    },
    {
      "id": "ppfIyMinus1",
      "op": "math.sub",
      "args": [
        "$n.ppfIyAcc5",
        "$p.scale"
      ]
    },
    {
      "id": "ppfIyNum",
      "op": "math.mul",
      "args": [
        "$n.ppfIyMinus1",
        "$p.ppfRatePlus1000"
      ]
    },
    {
      "id": "inspPpfInvested",
      "op": "math.mul",
      "args": [
        "$n.ppfAnnualDeposit",
        "$n.checkedInspectYear"
      ]
    },
    {
      "id": "inspPpfCorpus",
      "op": "math.mulDivRound",
      "args": [
        "$n.ppfAnnualDeposit",
        "$n.ppfIyNum",
        "$n.ppfFvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "inspPpfTaxSavedCum",
      "op": "math.mul",
      "args": [
        "$n.ppfAnnualTaxSaved",
        "$n.checkedInspectYear"
      ]
    },
    {
      "id": "npsIyMinus1",
      "op": "math.sub",
      "args": [
        "$n.npsIyAcc5",
        "$p.scale"
      ]
    },
    {
      "id": "npsIyNum",
      "op": "math.mul",
      "args": [
        "$n.npsIyMinus1",
        "$n.npsRatePlus1000"
      ]
    },
    {
      "id": "inspNpsInvested",
      "op": "math.mul",
      "args": [
        "$n.npsAnnualDeposit",
        "$n.checkedInspectYear"
      ]
    },
    {
      "id": "inspNpsCorpus",
      "op": "math.mulDivRound",
      "args": [
        "$n.npsAnnualDeposit",
        "$n.npsIyNum",
        "$n.npsFvDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "inspNpsLumpSum60",
      "op": "math.mulDivRound",
      "args": [
        "$n.inspNpsCorpus",
        "$p.npsLumpSumPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "inspNpsAnnuity40",
      "op": "math.sub",
      "args": [
        "$n.inspNpsCorpus",
        "$n.inspNpsLumpSum60"
      ]
    },
    {
      "id": "inspNpsMonthlyPension",
      "op": "math.mulDivRound",
      "args": [
        "$n.inspNpsAnnuity40",
        "$n.checkedAnnuityRateTenths",
        {
          "int": "12000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "inspNpsTaxSavedCum",
      "op": "math.mul",
      "args": [
        "$n.npsAnnualTaxSaved",
        "$n.checkedInspectYear"
      ]
    }
  ],
  "outputs": [
    {
      "id": "ppfAnnualDeposit",
      "ref": "$n.ppfAnnualDeposit",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "ppfExcessIgnored",
      "ref": "$n.ppfExcessIgnored",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsEmpDeposit",
      "ref": "$n.npsEmpDeposit",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsAnnualDeposit",
      "ref": "$n.npsAnnualDeposit",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "ppfDeductible",
      "ref": "$n.ppfDeductible",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsOwn80CCD1",
      "ref": "$n.npsOwn80CCD1",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsOwn80CCD1B",
      "ref": "$n.npsOwn80CCD1B",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "sec80Ccd1bCapInr",
      "ref": "$n.sec80Ccd1bCapInr",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "sec80Ccd2CapPaise",
      "ref": "$n.sec80Ccd2CapPaise",
      "type": "money"
    },
    {
      "id": "npsEmp80CCD2",
      "ref": "$n.npsEmp80CCD2",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsDeductible",
      "ref": "$n.npsDeductible",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "effRateBps10",
      "ref": "$n.effRateBps10",
      "type": "integer",
      "unit": "bps10"
    },
    {
      "id": "ppfAnnualTaxSaved",
      "ref": "$n.ppfAnnualTaxSaved",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsAnnualTaxSaved",
      "ref": "$n.npsAnnualTaxSaved",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "ppfMaturityPaise",
      "ref": "$n.ppfMaturityPaise",
      "type": "money"
    },
    {
      "id": "ppfCorpus",
      "ref": "$n.ppfCorpus",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsCorpus",
      "ref": "$n.npsCorpus",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsLumpSum60",
      "ref": "$n.npsLumpSum60",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsAnnuity40",
      "ref": "$n.npsAnnuity40",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsMonthlyPension",
      "ref": "$n.npsMonthlyPension",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "ppfTaxSavedTotal",
      "ref": "$n.ppfTaxSavedTotal",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "npsTaxSavedTotal",
      "ref": "$n.npsTaxSavedTotal",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "corpusDiff",
      "ref": "$n.corpusDiff",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "winnerCode",
      "ref": "$n.winnerCode",
      "type": "text"
    },
    {
      "id": "inspPpfInvested",
      "ref": "$n.inspPpfInvested",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "inspPpfCorpus",
      "ref": "$n.inspPpfCorpus",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "inspPpfTaxSavedCum",
      "ref": "$n.inspPpfTaxSavedCum",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "inspNpsInvested",
      "ref": "$n.inspNpsInvested",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "inspNpsCorpus",
      "ref": "$n.inspNpsCorpus",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "inspNpsLumpSum60",
      "ref": "$n.inspNpsLumpSum60",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "inspNpsAnnuity40",
      "ref": "$n.inspNpsAnnuity40",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "inspNpsMonthlyPension",
      "ref": "$n.inspNpsMonthlyPension",
      "type": "integer",
      "unit": "INR"
    },
    {
      "id": "inspNpsTaxSavedCum",
      "ref": "$n.inspNpsTaxSavedCum",
      "type": "integer",
      "unit": "INR"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "ppfCorpus",
          "npsCorpus",
          "corpusDiff"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "chart"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "local",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "IN-PPF-150K-15Y-NEW-REGIME",
      "IN-PPF-100K-15Y-EXACT",
      "IN-NPS-NEW-REGIME-10L-80CCD2-14",
      "IN-NPS-OLD-REGIME-10L-80CCD2-10-1B-50K",
      "IN-PPF-EXCESS-200K-CAPPED-150K",
      "IN-OLD-REGIME-80C-FULL-1B-ONLY",
      "IN-PPF-EXCEEDS-NPS-LOW-RETURN",
      "IN-PPF-30Y-BLOCK-EXTENSION"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
