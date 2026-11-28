// Nusantara in Numbers — data for the Republic of Indonesia.
// Every figure below is typed into this file by hand from published official
// releases (BPS — Statistics Indonesia, Bank Indonesia, World Bank) and is
// labelled on the site with its source and reference year. The site never
// fetches anything: this file is the whole database.

// Headline indicators shown as cards on the overview page.
// delta is the change against the previous period, in the unit's own terms.
export const indicators = [
  { id: 'population', label: 'Population', value: '281.6 million', numeric: 281.6, unit: 'people', period: 'Mid-2024 estimate', source: 'BPS population projection', delta: '+0.82% in a year', tone: 'up' },
  { id: 'gdp', label: 'Gross domestic product', value: 'Rp 22,139 trillion', numeric: 22139, unit: 'Rp trillion, current prices', period: 'Full year 2024', source: 'BPS national accounts', delta: 'US$ 1.40 trillion', tone: 'flat' },
  { id: 'growth', label: 'Economic growth', value: '5.03%', numeric: 5.03, unit: 'year on year', period: 'Full year 2024', source: 'BPS national accounts', delta: '5.05% in 2023', tone: 'flat' },
  { id: 'gdp-per-capita', label: 'GDP per capita', value: 'Rp 78.6 million', numeric: 78.6, unit: 'per person per year', period: 'Full year 2024', source: 'BPS national accounts', delta: 'about US$ 4,960', tone: 'up' },
  { id: 'inflation', label: 'Inflation (CPI)', value: '1.57%', numeric: 1.57, unit: 'year on year', period: 'December 2024', source: 'BPS consumer prices', delta: '2.61% in Dec 2023', tone: 'down' },
  { id: 'unemployment', label: 'Open unemployment rate', value: '4.91%', numeric: 4.91, unit: 'of the labour force', period: 'August 2024', source: 'BPS labour force survey (Sakernas)', delta: '7.47 million people', tone: 'down' },
  { id: 'poverty', label: 'Poverty rate', value: '8.57%', numeric: 8.57, unit: 'of the population', period: 'September 2024', source: 'BPS national socio-economic survey', delta: '24.06 million people', tone: 'down' },
  { id: 'hdi', label: 'Human Development Index', value: '74.20', numeric: 74.2, unit: 'index, 0–100 scale', period: '2024', source: 'BPS human development index', delta: '+0.53 points in a year', tone: 'up' },
  { id: 'exports', label: 'Exports of goods', value: 'US$ 264.7 billion', numeric: 264.7, unit: 'FOB, full year', period: 'Full year 2024', source: 'BPS foreign trade statistics', delta: '+2.3% in a year', tone: 'up' },
  { id: 'imports', label: 'Imports of goods', value: 'US$ 233.7 billion', numeric: 233.7, unit: 'CIF, full year', period: 'Full year 2024', source: 'BPS foreign trade statistics', delta: 'trade surplus US$ 31.0 bn', tone: 'flat' },
  { id: 'life-expectancy', label: 'Life expectancy at birth', value: '72.4 years', numeric: 72.4, unit: 'years', period: '2024', source: 'BPS / HDI component', delta: '71.1 years in 2019', tone: 'up' },
  { id: 'gini', label: 'Gini ratio (inequality)', value: '0.379', numeric: 0.379, unit: '0 = equal, 1 = unequal', period: 'September 2024', source: 'BPS expenditure distribution', delta: '0.388 in Sep 2023', tone: 'down' },
];

// Population by census and mid-year estimates, millions of people.
export const populationSeries = [
  { year: 1971, value: 119.2 }, { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 },
  { year: 2010, value: 237.6 }, { year: 2015, value: 255.5 },
  { year: 2020, value: 270.2 }, { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Real GDP growth, percent year on year.
export const growthSeries = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// Inflation, consumer prices, percent year on year (December of each year).
export const inflationSeries = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// GDP by industry, share of GDP at current prices, 2024 (percent).
export const sectors = [
  { name: 'Manufacturing', share: 18.98 },
  { name: 'Wholesale & retail trade', share: 13.08 },
  { name: 'Agriculture, forestry & fishing', share: 12.61 },
  { name: 'Construction', share: 10.01 },
  { name: 'Mining & quarrying', share: 9.15 },
  { name: 'Transport & storage', share: 6.21 },
  { name: 'Public administration & defence', share: 5.85 },
  { name: 'Information & communication', share: 4.31 },
  { name: 'Financial services', share: 4.15 },
  { name: 'Other industries', share: 15.65 },
];

// Population by five-year age group and sex, 2024 projection, millions.
// The pyramid is drawn from these two arrays (index 0 = ages 0–4 … 16 = 80+).
export const ageLabels = ['0–4', '5–9', '10–14', '15–19', '20–24', '25–29', '30–34', '35–39', '40–44', '45–49', '50–54', '55–59', '60–64', '65–69', '70–74', '75–79', '80+'];
export const ageMale = [11.6, 11.5, 11.4, 11.2, 11.3, 10.9, 10.5, 10.0, 9.3, 8.4, 7.3, 6.1, 4.9, 3.7, 2.6, 1.6, 1.1];
export const ageFemale = [11.0, 10.9, 10.8, 10.6, 10.8, 10.5, 10.2, 9.8, 9.2, 8.4, 7.4, 6.3, 5.2, 4.1, 3.0, 2.0, 1.6];

// Main export and import partners, 2024, US$ billion.
export const tradePartners = [
  { country: 'China', exports: 62.4, imports: 72.7 },
  { country: 'United States', exports: 26.3, imports: 12.0 },
  { country: 'Japan', exports: 20.8, imports: 15.9 },
  { country: 'India', exports: 20.3, imports: 5.9 },
  { country: 'Singapore', exports: 13.2, imports: 20.9 },
  { country: 'Malaysia', exports: 12.5, imports: 9.4 },
  { country: 'South Korea', exports: 10.6, imports: 9.8 },
  { country: 'Philippines', exports: 9.1, imports: 1.2 },
  { country: 'Vietnam', exports: 8.4, imports: 4.6 },
  { country: 'Australia', exports: 5.9, imports: 9.2 },
];

// The 38 provinces: capital, population (millions, 2024 estimate based on the
// 2020 census and BPS projections), HDI 2024 and poverty rate 2024 (percent).
export const provinces = [
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', population: 5.55, hdi: 74.4, poverty: 12.64 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', population: 15.59, hdi: 75.76, poverty: 7.99 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', population: 5.84, hdi: 76.43, poverty: 5.42 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', population: 6.73, hdi: 76.09, poverty: 6.36 },
  { name: 'Jambi', capital: 'Jambi', island: 'Sumatra', population: 3.72, hdi: 74.85, poverty: 7.1 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', population: 8.84, hdi: 74.42, poverty: 10.51 },
  { name: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatra', population: 2.11, hdi: 74.34, poverty: 13.58 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', population: 9.42, hdi: 73.36, poverty: 10.69 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', island: 'Sumatra', population: 1.52, hdi: 74.92, poverty: 4.26 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', population: 2.18, hdi: 79.89, poverty: 4.85 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', population: 10.56, hdi: 84.15, poverty: 4.3 },
  { name: 'West Java', capital: 'Bandung', island: 'Java', population: 49.94, hdi: 74.31, poverty: 7.08 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', population: 37.89, hdi: 74.9, poverty: 9.58 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', population: 3.76, hdi: 82.37, poverty: 10.83 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', population: 41.81, hdi: 75.41, poverty: 9.79 },
  { name: 'Banten', capital: 'Serang', island: 'Java', population: 12.43, hdi: 76.9, poverty: 5.84 },
  { name: 'Bali', capital: 'Denpasar', island: 'Bali & Nusa Tenggara', population: 4.29, hdi: 79.36, poverty: 3.8 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Bali & Nusa Tenggara', population: 5.65, hdi: 73.1, poverty: 12.91 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Bali & Nusa Tenggara', population: 5.66, hdi: 68.85, poverty: 19.02 },
  { name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', population: 5.87, hdi: 71.7, poverty: 6.25 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', population: 2.81, hdi: 74.7, poverty: 5.17 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', island: 'Kalimantan', population: 4.3, hdi: 75.19, poverty: 4.02 },
  { name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', population: 3.96, hdi: 79.39, poverty: 5.78 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', population: 0.74, hdi: 73.65, poverty: 6.18 },
  { name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', population: 2.7, hdi: 75.4, poverty: 7.31 },
  { name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', population: 3.12, hdi: 72.24, poverty: 11.77 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', population: 9.46, hdi: 74.97, poverty: 8.06 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', population: 2.79, hdi: 74.31, poverty: 10.63 },
  { name: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', population: 1.24, hdi: 71.98, poverty: 14.57 },
  { name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', population: 1.53, hdi: 69.8, poverty: 10.71 },
  { name: 'Maluku', capital: 'Ambon', island: 'Maluku & Papua', population: 1.95, hdi: 72.94, poverty: 16.05 },
  { name: 'North Maluku', capital: 'Sofifi', island: 'Maluku & Papua', population: 1.37, hdi: 71.84, poverty: 6.32 },
  { name: 'West Papua', capital: 'Manokwari', island: 'Maluku & Papua', population: 0.56, hdi: 67.7, poverty: 21.66 },
  { name: 'Papua', capital: 'Jayapura', island: 'Maluku & Papua', population: 1.09, hdi: 62.25, poverty: 18.59 },
  { name: 'Central Papua', capital: 'Nabire', island: 'Maluku & Papua', population: 1.35, hdi: 60.25, poverty: 31.0 },
  { name: 'Highland Papua', capital: 'Wamena', island: 'Maluku & Papua', population: 1.45, hdi: 55.36, poverty: 34.11 },
  { name: 'South Papua', capital: 'Merauke', island: 'Maluku & Papua', population: 0.53, hdi: 68.57, poverty: 19.6 },
  { name: 'Southwest Papua', capital: 'Sorong', island: 'Maluku & Papua', population: 0.62, hdi: 69.84, poverty: 18.13 },
];

// Quick facts used on the overview and about pages.
export const quickFacts = [
  { label: 'Capital', value: 'Jakarta' },
  { label: 'Provinces', value: '38' },
  { label: 'Regencies & cities', value: '514' },
  { label: 'Islands', value: 'more than 17,000' },
  { label: 'Land area', value: '1,904,569 km²' },
  { label: 'Population density', value: '148 people per km²' },
  { label: 'Urban population', value: '58.6% (2024)' },
  { label: 'Median age', value: '30.4 years' },
  { label: 'Fertility rate', value: '2.1 children per woman' },
  { label: 'Adult literacy', value: '96.5%' },
  { label: 'Mean years of schooling', value: '8.9 years' },
  { label: 'Internet users', value: '79.5% of population (2024)' },
];
