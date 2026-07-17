// countries.js
// -----------------------------------------------------------------------------
// Country/flag/capital dataset - one entry per UN member state plus the UN
// General Assembly non-member observer states (Holy See, State of Palestine).
// Sourced from: https://en.wikipedia.org/wiki/List_of_national_flags_of_sovereign_states
//
// Loaded as a plain <script> tag (not fetch()) on purpose: fetch()-ing a local
// JSON file is blocked by browser security policy when a page is opened
// directly from disk (file://), which is how people often first open a static
// site. A <script src="..."> has no such restriction, so the game works whether
// you double-click index.html, serve it locally, or host it on GitHub Pages.
//
// The content below is still a plain JSON array (just assigned to a variable) -
// edit it exactly as you would edit JSON. Each entry:
//   name      - country name
//   code      - ISO 3166-1 alpha-2 code, used to build the flagcdn.com image URL
//   capital   - capital city
//   region    - UN geoscheme region (Africa, Americas, Asia, Europe, Oceania)
//   subregion - UN geoscheme subregion, used for same-region distractor selection
// -----------------------------------------------------------------------------
window.COUNTRIES_DATA = [
  {
    "name": "Algeria",
    "code": "dz",
    "capital": "Algiers",
    "region": "Africa",
    "subregion": "Northern Africa"
  },
  {
    "name": "Egypt",
    "code": "eg",
    "capital": "Cairo",
    "region": "Africa",
    "subregion": "Northern Africa"
  },
  {
    "name": "Libya",
    "code": "ly",
    "capital": "Tripoli",
    "region": "Africa",
    "subregion": "Northern Africa"
  },
  {
    "name": "Morocco",
    "code": "ma",
    "capital": "Rabat",
    "region": "Africa",
    "subregion": "Northern Africa"
  },
  {
    "name": "Sudan",
    "code": "sd",
    "capital": "Khartoum",
    "region": "Africa",
    "subregion": "Northern Africa"
  },
  {
    "name": "Tunisia",
    "code": "tn",
    "capital": "Tunis",
    "region": "Africa",
    "subregion": "Northern Africa"
  },
  {
    "name": "Burundi",
    "code": "bi",
    "capital": "Gitega",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Comoros",
    "code": "km",
    "capital": "Moroni",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Djibouti",
    "code": "dj",
    "capital": "Djibouti",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Eritrea",
    "code": "er",
    "capital": "Asmara",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Ethiopia",
    "code": "et",
    "capital": "Addis Ababa",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Kenya",
    "code": "ke",
    "capital": "Nairobi",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Madagascar",
    "code": "mg",
    "capital": "Antananarivo",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Malawi",
    "code": "mw",
    "capital": "Lilongwe",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Mauritius",
    "code": "mu",
    "capital": "Port Louis",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Mozambique",
    "code": "mz",
    "capital": "Maputo",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Rwanda",
    "code": "rw",
    "capital": "Kigali",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Seychelles",
    "code": "sc",
    "capital": "Victoria",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Somalia",
    "code": "so",
    "capital": "Mogadishu",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "South Sudan",
    "code": "ss",
    "capital": "Juba",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Uganda",
    "code": "ug",
    "capital": "Kampala",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Tanzania",
    "code": "tz",
    "capital": "Dodoma",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Zambia",
    "code": "zm",
    "capital": "Lusaka",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Zimbabwe",
    "code": "zw",
    "capital": "Harare",
    "region": "Africa",
    "subregion": "Eastern Africa"
  },
  {
    "name": "Angola",
    "code": "ao",
    "capital": "Luanda",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "Cameroon",
    "code": "cm",
    "capital": "Yaoundé",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "Central African Republic",
    "code": "cf",
    "capital": "Bangui",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "Chad",
    "code": "td",
    "capital": "N'Djamena",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "Congo",
    "code": "cg",
    "capital": "Brazzaville",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "DR Congo",
    "code": "cd",
    "capital": "Kinshasa",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "Equatorial Guinea",
    "code": "gq",
    "capital": "Malabo",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "Gabon",
    "code": "ga",
    "capital": "Libreville",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "Sao Tome and Principe",
    "code": "st",
    "capital": "São Tomé",
    "region": "Africa",
    "subregion": "Middle Africa"
  },
  {
    "name": "Botswana",
    "code": "bw",
    "capital": "Gaborone",
    "region": "Africa",
    "subregion": "Southern Africa"
  },
  {
    "name": "Eswatini",
    "code": "sz",
    "capital": "Mbabane",
    "region": "Africa",
    "subregion": "Southern Africa"
  },
  {
    "name": "Lesotho",
    "code": "ls",
    "capital": "Maseru",
    "region": "Africa",
    "subregion": "Southern Africa"
  },
  {
    "name": "Namibia",
    "code": "na",
    "capital": "Windhoek",
    "region": "Africa",
    "subregion": "Southern Africa"
  },
  {
    "name": "South Africa",
    "code": "za",
    "capital": "Pretoria",
    "region": "Africa",
    "subregion": "Southern Africa"
  },
  {
    "name": "Benin",
    "code": "bj",
    "capital": "Porto-Novo",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Burkina Faso",
    "code": "bf",
    "capital": "Ouagadougou",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Cabo Verde",
    "code": "cv",
    "capital": "Praia",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Cote d'Ivoire",
    "code": "ci",
    "capital": "Yamoussoukro",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Gambia",
    "code": "gm",
    "capital": "Banjul",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Ghana",
    "code": "gh",
    "capital": "Accra",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Guinea",
    "code": "gn",
    "capital": "Conakry",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Guinea-Bissau",
    "code": "gw",
    "capital": "Bissau",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Liberia",
    "code": "lr",
    "capital": "Monrovia",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Mali",
    "code": "ml",
    "capital": "Bamako",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Mauritania",
    "code": "mr",
    "capital": "Nouakchott",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Niger",
    "code": "ne",
    "capital": "Niamey",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Nigeria",
    "code": "ng",
    "capital": "Abuja",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Senegal",
    "code": "sn",
    "capital": "Dakar",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Sierra Leone",
    "code": "sl",
    "capital": "Freetown",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Togo",
    "code": "tg",
    "capital": "Lomé",
    "region": "Africa",
    "subregion": "Western Africa"
  },
  {
    "name": "Canada",
    "code": "ca",
    "capital": "Ottawa",
    "region": "Americas",
    "subregion": "Northern America"
  },
  {
    "name": "United States",
    "code": "us",
    "capital": "Washington, D.C.",
    "region": "Americas",
    "subregion": "Northern America"
  },
  {
    "name": "Antigua and Barbuda",
    "code": "ag",
    "capital": "Saint John's",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Bahamas",
    "code": "bs",
    "capital": "Nassau",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Barbados",
    "code": "bb",
    "capital": "Bridgetown",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Cuba",
    "code": "cu",
    "capital": "Havana",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Dominica",
    "code": "dm",
    "capital": "Roseau",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Dominican Republic",
    "code": "do",
    "capital": "Santo Domingo",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Grenada",
    "code": "gd",
    "capital": "Saint George's",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Haiti",
    "code": "ht",
    "capital": "Port-au-Prince",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Jamaica",
    "code": "jm",
    "capital": "Kingston",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Saint Kitts and Nevis",
    "code": "kn",
    "capital": "Basseterre",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Saint Lucia",
    "code": "lc",
    "capital": "Castries",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Saint Vincent and the Grenadines",
    "code": "vc",
    "capital": "Kingstown",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Trinidad and Tobago",
    "code": "tt",
    "capital": "Port of Spain",
    "region": "Americas",
    "subregion": "Caribbean"
  },
  {
    "name": "Belize",
    "code": "bz",
    "capital": "Belmopan",
    "region": "Americas",
    "subregion": "Central America"
  },
  {
    "name": "Costa Rica",
    "code": "cr",
    "capital": "San José",
    "region": "Americas",
    "subregion": "Central America"
  },
  {
    "name": "El Salvador",
    "code": "sv",
    "capital": "San Salvador",
    "region": "Americas",
    "subregion": "Central America"
  },
  {
    "name": "Guatemala",
    "code": "gt",
    "capital": "Guatemala City",
    "region": "Americas",
    "subregion": "Central America"
  },
  {
    "name": "Honduras",
    "code": "hn",
    "capital": "Tegucigalpa",
    "region": "Americas",
    "subregion": "Central America"
  },
  {
    "name": "Mexico",
    "code": "mx",
    "capital": "Mexico City",
    "region": "Americas",
    "subregion": "Central America"
  },
  {
    "name": "Nicaragua",
    "code": "ni",
    "capital": "Managua",
    "region": "Americas",
    "subregion": "Central America"
  },
  {
    "name": "Panama",
    "code": "pa",
    "capital": "Panama City",
    "region": "Americas",
    "subregion": "Central America"
  },
  {
    "name": "Argentina",
    "code": "ar",
    "capital": "Buenos Aires",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Bolivia",
    "code": "bo",
    "capital": "Sucre",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Brazil",
    "code": "br",
    "capital": "Brasília",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Chile",
    "code": "cl",
    "capital": "Santiago",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Colombia",
    "code": "co",
    "capital": "Bogotá",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Ecuador",
    "code": "ec",
    "capital": "Quito",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Guyana",
    "code": "gy",
    "capital": "Georgetown",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Paraguay",
    "code": "py",
    "capital": "Asunción",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Peru",
    "code": "pe",
    "capital": "Lima",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Suriname",
    "code": "sr",
    "capital": "Paramaribo",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Uruguay",
    "code": "uy",
    "capital": "Montevideo",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Venezuela",
    "code": "ve",
    "capital": "Caracas",
    "region": "Americas",
    "subregion": "South America"
  },
  {
    "name": "Kazakhstan",
    "code": "kz",
    "capital": "Astana",
    "region": "Asia",
    "subregion": "Central Asia"
  },
  {
    "name": "Kyrgyzstan",
    "code": "kg",
    "capital": "Bishkek",
    "region": "Asia",
    "subregion": "Central Asia"
  },
  {
    "name": "Tajikistan",
    "code": "tj",
    "capital": "Dushanbe",
    "region": "Asia",
    "subregion": "Central Asia"
  },
  {
    "name": "Turkmenistan",
    "code": "tm",
    "capital": "Ashgabat",
    "region": "Asia",
    "subregion": "Central Asia"
  },
  {
    "name": "Uzbekistan",
    "code": "uz",
    "capital": "Tashkent",
    "region": "Asia",
    "subregion": "Central Asia"
  },
  {
    "name": "China",
    "code": "cn",
    "capital": "Beijing",
    "region": "Asia",
    "subregion": "Eastern Asia"
  },
  {
    "name": "Japan",
    "code": "jp",
    "capital": "Tokyo",
    "region": "Asia",
    "subregion": "Eastern Asia"
  },
  {
    "name": "Mongolia",
    "code": "mn",
    "capital": "Ulaanbaatar",
    "region": "Asia",
    "subregion": "Eastern Asia"
  },
  {
    "name": "North Korea",
    "code": "kp",
    "capital": "Pyongyang",
    "region": "Asia",
    "subregion": "Eastern Asia"
  },
  {
    "name": "South Korea",
    "code": "kr",
    "capital": "Seoul",
    "region": "Asia",
    "subregion": "Eastern Asia"
  },
  {
    "name": "Brunei",
    "code": "bn",
    "capital": "Bandar Seri Begawan",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Cambodia",
    "code": "kh",
    "capital": "Phnom Penh",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Indonesia",
    "code": "id",
    "capital": "Jakarta",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Laos",
    "code": "la",
    "capital": "Vientiane",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Malaysia",
    "code": "my",
    "capital": "Kuala Lumpur",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Myanmar",
    "code": "mm",
    "capital": "Naypyidaw",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Philippines",
    "code": "ph",
    "capital": "Manila",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Singapore",
    "code": "sg",
    "capital": "Singapore",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Thailand",
    "code": "th",
    "capital": "Bangkok",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Timor-Leste",
    "code": "tl",
    "capital": "Dili",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Vietnam",
    "code": "vn",
    "capital": "Hanoi",
    "region": "Asia",
    "subregion": "South-eastern Asia"
  },
  {
    "name": "Afghanistan",
    "code": "af",
    "capital": "Kabul",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "Bangladesh",
    "code": "bd",
    "capital": "Dhaka",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "Bhutan",
    "code": "bt",
    "capital": "Thimphu",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "India",
    "code": "in",
    "capital": "New Delhi",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "Iran",
    "code": "ir",
    "capital": "Tehran",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "Maldives",
    "code": "mv",
    "capital": "Malé",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "Nepal",
    "code": "np",
    "capital": "Kathmandu",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "Pakistan",
    "code": "pk",
    "capital": "Islamabad",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "Sri Lanka",
    "code": "lk",
    "capital": "Sri Jayawardenepura Kotte",
    "region": "Asia",
    "subregion": "Southern Asia"
  },
  {
    "name": "Armenia",
    "code": "am",
    "capital": "Yerevan",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Azerbaijan",
    "code": "az",
    "capital": "Baku",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Bahrain",
    "code": "bh",
    "capital": "Manama",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Cyprus",
    "code": "cy",
    "capital": "Nicosia",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Georgia",
    "code": "ge",
    "capital": "Tbilisi",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Iraq",
    "code": "iq",
    "capital": "Baghdad",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Israel",
    "code": "il",
    "capital": "Jerusalem",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Jordan",
    "code": "jo",
    "capital": "Amman",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Kuwait",
    "code": "kw",
    "capital": "Kuwait City",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Lebanon",
    "code": "lb",
    "capital": "Beirut",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Oman",
    "code": "om",
    "capital": "Muscat",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Qatar",
    "code": "qa",
    "capital": "Doha",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Saudi Arabia",
    "code": "sa",
    "capital": "Riyadh",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "State of Palestine",
    "code": "ps",
    "capital": "Ramallah",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Syria",
    "code": "sy",
    "capital": "Damascus",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Turkey",
    "code": "tr",
    "capital": "Ankara",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "United Arab Emirates",
    "code": "ae",
    "capital": "Abu Dhabi",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Yemen",
    "code": "ye",
    "capital": "Sana'a",
    "region": "Asia",
    "subregion": "Western Asia"
  },
  {
    "name": "Belarus",
    "code": "by",
    "capital": "Minsk",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Bulgaria",
    "code": "bg",
    "capital": "Sofia",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Czechia",
    "code": "cz",
    "capital": "Prague",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Hungary",
    "code": "hu",
    "capital": "Budapest",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Moldova",
    "code": "md",
    "capital": "Chisinau",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Poland",
    "code": "pl",
    "capital": "Warsaw",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Romania",
    "code": "ro",
    "capital": "Bucharest",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Russia",
    "code": "ru",
    "capital": "Moscow",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Slovakia",
    "code": "sk",
    "capital": "Bratislava",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Ukraine",
    "code": "ua",
    "capital": "Kyiv",
    "region": "Europe",
    "subregion": "Eastern Europe"
  },
  {
    "name": "Denmark",
    "code": "dk",
    "capital": "Copenhagen",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Estonia",
    "code": "ee",
    "capital": "Tallinn",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Finland",
    "code": "fi",
    "capital": "Helsinki",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Iceland",
    "code": "is",
    "capital": "Reykjavik",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Ireland",
    "code": "ie",
    "capital": "Dublin",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Latvia",
    "code": "lv",
    "capital": "Riga",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Lithuania",
    "code": "lt",
    "capital": "Vilnius",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Norway",
    "code": "no",
    "capital": "Oslo",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Sweden",
    "code": "se",
    "capital": "Stockholm",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "United Kingdom",
    "code": "gb",
    "capital": "London",
    "region": "Europe",
    "subregion": "Northern Europe"
  },
  {
    "name": "Albania",
    "code": "al",
    "capital": "Tirana",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Andorra",
    "code": "ad",
    "capital": "Andorra la Vella",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Bosnia and Herzegovina",
    "code": "ba",
    "capital": "Sarajevo",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Croatia",
    "code": "hr",
    "capital": "Zagreb",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Greece",
    "code": "gr",
    "capital": "Athens",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Italy",
    "code": "it",
    "capital": "Rome",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Malta",
    "code": "mt",
    "capital": "Valletta",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Montenegro",
    "code": "me",
    "capital": "Podgorica",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "North Macedonia",
    "code": "mk",
    "capital": "Skopje",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Portugal",
    "code": "pt",
    "capital": "Lisbon",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "San Marino",
    "code": "sm",
    "capital": "San Marino",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Serbia",
    "code": "rs",
    "capital": "Belgrade",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Slovenia",
    "code": "si",
    "capital": "Ljubljana",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Spain",
    "code": "es",
    "capital": "Madrid",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Holy See",
    "code": "va",
    "capital": "Vatican City",
    "region": "Europe",
    "subregion": "Southern Europe"
  },
  {
    "name": "Austria",
    "code": "at",
    "capital": "Vienna",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "Belgium",
    "code": "be",
    "capital": "Brussels",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "France",
    "code": "fr",
    "capital": "Paris",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "Germany",
    "code": "de",
    "capital": "Berlin",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "Liechtenstein",
    "code": "li",
    "capital": "Vaduz",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "Luxembourg",
    "code": "lu",
    "capital": "Luxembourg",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "Monaco",
    "code": "mc",
    "capital": "Monaco",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "Netherlands",
    "code": "nl",
    "capital": "Amsterdam",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "Switzerland",
    "code": "ch",
    "capital": "Bern",
    "region": "Europe",
    "subregion": "Western Europe"
  },
  {
    "name": "Australia",
    "code": "au",
    "capital": "Canberra",
    "region": "Oceania",
    "subregion": "Australia and New Zealand"
  },
  {
    "name": "New Zealand",
    "code": "nz",
    "capital": "Wellington",
    "region": "Oceania",
    "subregion": "Australia and New Zealand"
  },
  {
    "name": "Fiji",
    "code": "fj",
    "capital": "Suva",
    "region": "Oceania",
    "subregion": "Melanesia"
  },
  {
    "name": "Papua New Guinea",
    "code": "pg",
    "capital": "Port Moresby",
    "region": "Oceania",
    "subregion": "Melanesia"
  },
  {
    "name": "Solomon Islands",
    "code": "sb",
    "capital": "Honiara",
    "region": "Oceania",
    "subregion": "Melanesia"
  },
  {
    "name": "Vanuatu",
    "code": "vu",
    "capital": "Port Vila",
    "region": "Oceania",
    "subregion": "Melanesia"
  },
  {
    "name": "Kiribati",
    "code": "ki",
    "capital": "South Tarawa",
    "region": "Oceania",
    "subregion": "Micronesia"
  },
  {
    "name": "Marshall Islands",
    "code": "mh",
    "capital": "Majuro",
    "region": "Oceania",
    "subregion": "Micronesia"
  },
  {
    "name": "Micronesia",
    "code": "fm",
    "capital": "Palikir",
    "region": "Oceania",
    "subregion": "Micronesia"
  },
  {
    "name": "Nauru",
    "code": "nr",
    "capital": "Yaren",
    "region": "Oceania",
    "subregion": "Micronesia"
  },
  {
    "name": "Palau",
    "code": "pw",
    "capital": "Ngerulmud",
    "region": "Oceania",
    "subregion": "Micronesia"
  },
  {
    "name": "Samoa",
    "code": "ws",
    "capital": "Apia",
    "region": "Oceania",
    "subregion": "Polynesia"
  },
  {
    "name": "Tonga",
    "code": "to",
    "capital": "Nuku'alofa",
    "region": "Oceania",
    "subregion": "Polynesia"
  },
  {
    "name": "Tuvalu",
    "code": "tv",
    "capital": "Funafuti",
    "region": "Oceania",
    "subregion": "Polynesia"
  }
];
