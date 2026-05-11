const fs = require('fs');
const path = require('path');

const years = [
  2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033,
];

/** US-only hierarchy: region → states + “Rest of …” */
const US_BY_REGION = {
  Northeast: [
    'Pennsylvania',
    'New York',
    'New Jersey',
    'Massachusetts',
    'Rest of Northeast',
  ],
  Midwest: ['Ohio', 'Illinois', 'Michigan', 'Minnesota', 'Rest of Midwest'],
  South: ['Texas', 'Florida', 'Georgia', 'North Carolina', 'Rest of South'],
  West: ['California', 'Washington', 'Colorado', 'Arizona', 'Rest of West'],
};

const REGION_NAMES = Object.keys(US_BY_REGION);
const ALL_STATES = REGION_NAMES.flatMap((r) => US_BY_REGION[r]);

const REGION_SHARE = {
  Northeast: 0.2,
  Midwest: 0.22,
  South: 0.33,
  West: 0.25,
};

function normalizeShares(obj) {
  const sum = Object.values(obj).reduce((a, b) => a + b, 0);
  const out = {};
  Object.entries(obj).forEach(([k, v]) => {
    out[k] = v / sum;
  });
  return out;
}

/** Within each region — Rest gets a modest share vs. named states */
function stateShares(region) {
  const states = US_BY_REGION[region];
  const raw = {};
  states.forEach((name) => {
    raw[name] = name.startsWith('Rest of') ? 1 : 1.65;
  });
  return normalizeShares(raw);
}

const SOFTWARE_SHARES = normalizeShares({
  'Registration, Enrollment And Membership Management Software': 0.07,
  'Team, Roster And Athlete Administration Software': 0.07,
  'League, Season And Competition Administration Software': 0.07,
  'Scheduling And Calendar Management Software': 0.07,
  'Tournament And Event Operations Software': 0.065,
  'Facility, Field, Court And Venue Reservation Management Software': 0.065,
  'Payments, Billing And Fee Management Software': 0.07,
  'Communication And Notification Management Software': 0.065,
  'Website, Portal And Mobile App Administration Software': 0.07,
  'Volunteer, Staff, Coach And Officials Administration Software': 0.06,
  'Compliance, Eligibility, Safety And Risk Management Software': 0.065,
  'Camps, Clinics And Lessons Administration Software': 0.055,
  'Equipment, Uniform, Inventory And Asset Management Software': 0.055,
  'Reporting, Dashboards And Administrative Analytics Software': 0.055,
  'Others (Travel coordination, accreditation tracking, locker allocation, award tracking, and document management)':
    0.045,
});

const SERVICES_SHARES = normalizeShares({
  'Implementation And Deployment Services': 0.22,
  'Integration Services': 0.2,
  'Training And Consulting Services': 0.22,
  'Support And Maintenance Services': 0.24,
  'Managed Administration Services': 0.12,
});

const SOFTWARE_VS_SERVICES = { Software: 0.72, Services: 0.28 };

const FLAT_SEGMENT_TYPES = {
  'By Deployment Mode': normalizeShares({
    'Cloud-Based Deployment': 0.52,
    'On-Premises Deployment': 0.28,
    'Hybrid Deployment': 0.2,
  }),
  'By Platform Access Type': normalizeShares({
    'Web-Only Platform': 0.22,
    'Mobile-Only Platform': 0.18,
    'Desktop-Only Platform': 0.12,
    'Multi-Interface Platform': 0.48,
  }),
  'By Organization Size': normalizeShares({
    'Small And Medium Organizations': 0.58,
    'Large Organizations': 0.42,
  }),
  'By Buyer Organization Type': normalizeShares({
    'Youth And Amateur Sports Clubs, Leagues And Associations': 0.22,
    'School, College And University Athletic Departments': 0.2,
    'Professional And Semi-Professional Sports Organizations': 0.16,
    'Municipal Parks And Recreation Departments': 0.12,
    'Private Sports Facilities And Venue Operators': 0.1,
    'Sports Academies And Training Centers': 0.09,
    'Others (Tournament And Event Management Organizations, Corporate And Workplace Sports Program Operators, etc.)':
      0.11,
  }),
};

const volumePerMillionUSD = 22;

let seed = 42;
function seededRandom() {
  seed = (seed * 16807 + 0) % 2147483647;
  return (seed - 1) / 2147483646;
}

function addNoise(value, noiseLevel = 0.025) {
  return value * (1 + (seededRandom() - 0.5) * 2 * noiseLevel);
}

function roundTo1(val) {
  return Math.round(val * 10) / 10;
}

function roundToInt(val) {
  return Math.round(val);
}

function generateTimeSeries(baseValue, growthRate, roundFn) {
  const series = {};
  for (let i = 0; i < years.length; i++) {
    const yr = years[i];
    series[yr] = roundFn(addNoise(baseValue * Math.pow(1 + growthRate, i)));
  }
  return series;
}

function geoGrowthModifier(geoKey) {
  const h = (s) => {
    let x = 0;
    for (let i = 0; i < s.length; i++) x = (x + s.charCodeAt(i) * (i + 1)) % 997;
    return 0.92 + (x % 17) / 100;
  };
  return h(geoKey);
}

/** Sum leaf time series under a branch (rolls up totals on the parent object for dashboards that use aggregation_level 2). */
function rollupBranchLeaves(leafMap, roundFn) {
  const rollup = {};
  for (let i = 0; i < years.length; i++) {
    const yr = years[i];
    let sum = 0;
    Object.values(leafMap).forEach((ts) => {
      sum += ts[yr] || 0;
    });
    rollup[yr] = roundFn(sum);
  }
  return rollup;
}

function buildByOffering(marketBase, growthRate, roundFn) {
  const g0 = growthRate;
  const softwareLeaves = {};
  Object.entries(SOFTWARE_SHARES).forEach(([name, sh]) => {
    const segG = g0 * (0.95 + seededRandom() * 0.12);
    const base = marketBase * SOFTWARE_VS_SERVICES.Software * sh;
    softwareLeaves[name] = generateTimeSeries(base, segG, roundFn);
  });
  const servicesLeaves = {};
  Object.entries(SERVICES_SHARES).forEach(([name, sh]) => {
    const segG = g0 * (0.95 + seededRandom() * 0.12);
    const base = marketBase * SOFTWARE_VS_SERVICES.Services * sh;
    servicesLeaves[name] = generateTimeSeries(base, segG, roundFn);
  });
  return {
    Software: { ...rollupBranchLeaves(softwareLeaves, roundFn), ...softwareLeaves },
    Services: { ...rollupBranchLeaves(servicesLeaves, roundFn), ...servicesLeaves },
  };
}

function buildFlatSegmentType(segType, sharesObj, marketBase, growthRate, roundFn) {
  const branch = {};
  Object.entries(sharesObj).forEach(([name, sh]) => {
    const segG = growthRate * (0.94 + seededRandom() * 0.14);
    branch[name] = generateTimeSeries(marketBase * sh, segG, roundFn);
  });
  return branch;
}

/** Nested By Region tree under “United States” only */
function buildByRegionTree(usMarketBase2021, growthRate, roundFn) {
  const tree = {};
  REGION_NAMES.forEach((region) => {
    const regBase = usMarketBase2021 * REGION_SHARE[region];
    const rg = growthRate * geoGrowthModifier(region);
    const shareMap = stateShares(region);
    const node = {};
    Object.assign(node, generateTimeSeries(regBase, rg, roundFn));
    Object.entries(shareMap).forEach(([st, sh]) => {
      const sg = growthRate * geoGrowthModifier(region + st);
      node[st] = generateTimeSeries(regBase * sh, sg, roundFn);
    });
    tree[region] = node;
  });
  return tree;
}

/** All non–By Region segment blocks for a geography with market size base2021 */
function buildSegmentTypesForGeo(geoKey, base2021, roundFn) {
  const g = 0.108 * geoGrowthModifier(geoKey);
  const data = {
    'By Offering': buildByOffering(base2021, g, roundFn),
  };
  Object.entries(FLAT_SEGMENT_TYPES).forEach(([segType, shares]) => {
    data[segType] = buildFlatSegmentType(segType, shares, base2021, g, roundFn);
  });
  return data;
}

function mergeByRegion(existing, regionTree) {
  return { ...existing, 'By Region': regionTree };
}

/** Placeholder segmentation JSON (structure only — matches value.json keys) */
function buildSegmentationSkeleton() {
  const emptyLeaves = (sharesObj) =>
    Object.fromEntries(Object.keys(sharesObj).map((k) => [k, {}]));
  const offering = {
    Software: emptyLeaves(SOFTWARE_SHARES),
    Services: emptyLeaves(SERVICES_SHARES),
  };
  const byRegion = {};
  REGION_NAMES.forEach((region) => {
    const o = {};
    US_BY_REGION[region].forEach((st) => {
      o[st] = {};
    });
    byRegion[region] = o;
  });
  return {
    'United States': {
      'By Region': byRegion,
      'By Offering': offering,
      'By Deployment Mode': emptyLeaves(FLAT_SEGMENT_TYPES['By Deployment Mode']),
      'By Platform Access Type': emptyLeaves(FLAT_SEGMENT_TYPES['By Platform Access Type']),
      'By Organization Size': emptyLeaves(FLAT_SEGMENT_TYPES['By Organization Size']),
      'By Buyer Organization Type': emptyLeaves(
        FLAT_SEGMENT_TYPES['By Buyer Organization Type']
      ),
    },
  };
}

/** National market baseline (USD million, 2021) */
const US_TOTAL_BASE = 2450;

function generateData(isVolume) {
  const roundFn = isVolume ? roundToInt : roundTo1;
  const mult = isVolume ? volumePerMillionUSD : 1;
  const data = {};

  const usBase = US_TOTAL_BASE * mult;

  const nationalTypes = buildSegmentTypesForGeo('United States', usBase, roundFn);
  data['United States'] = mergeByRegion(
    nationalTypes,
    buildByRegionTree(usBase, 0.108 * geoGrowthModifier('US'), roundFn)
  );

  REGION_NAMES.forEach((region) => {
    const rBase = usBase * REGION_SHARE[region];
    data[region] = buildSegmentTypesForGeo(region, rBase, roundFn);
    const shares = stateShares(region);
    US_BY_REGION[region].forEach((state) => {
      const sb = rBase * shares[state];
      data[state] = buildSegmentTypesForGeo(state, sb, roundFn);
    });
  });

  return data;
}

seed = 42;
const valueData = generateData(false);
seed = 7001;
const volumeData = generateData(true);

const outDir = path.join(__dirname, 'public', 'data');
fs.writeFileSync(
  path.join(outDir, 'value.json'),
  JSON.stringify(valueData, null, 2)
);
fs.writeFileSync(
  path.join(outDir, 'volume.json'),
  JSON.stringify(volumeData, null, 2)
);
fs.writeFileSync(
  path.join(outDir, 'segmentation_analysis.json'),
  JSON.stringify(buildSegmentationSkeleton(), null, 2)
);

console.log('Generated US-only SPM value.json, volume.json, segmentation_analysis.json');
console.log(
  'Geographies:',
  Object.keys(valueData).length,
  ALL_STATES.length + REGION_NAMES.length + 1,
  `(United States + ${REGION_NAMES.length} regions + ${ALL_STATES.length} subregions)`
);
