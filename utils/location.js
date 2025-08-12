import { ListTimeZones } from './timezoneFormatter';

const { optionsObject: TIMEZONE_TO_LOCATION } = ListTimeZones();

/**
 * Location tracking utilities for the chatbot application
 * This module provides functions to determine user location in "City, Country" format
 */

// Mapping of timezone to city/country (extensive mapping for common timezones)
export const TIMEZONE_TO_LOCATION1 = {
  // North America

  'America/New_York': 'New York, United States',
  'America/Chicago': 'Chicago, United States',
  'America/Denver': 'Denver, United States',
  'America/Los_Angeles': 'Los Angeles, United States',
  'America/Phoenix': 'Phoenix, United States',
  'America/Anchorage': 'Anchorage, United States',
  'America/Honolulu': 'Honolulu, United States',
  'America/Toronto': 'Toronto, Canada',
  'America/Vancouver': 'Vancouver, Canada',
  'America/Montreal': 'Montreal, Canada',
  'America/Edmonton': 'Edmonton, Canada',
  'America/Winnipeg': 'Winnipeg, Canada',
  'America/Halifax': 'Halifax, Canada',
  'America/St_Johns': "St. John's, Canada",
  'America/Mexico_City': 'Mexico City, Mexico',
  'America/Tijuana': 'Tijuana, Mexico',
  'America/Monterrey': 'Monterrey, Mexico',
  'America/Cancun': 'Cancun, Mexico',
  'America/Havana': 'Havana, Cuba',
  'America/Jamaica': 'Kingston, Jamaica',
  'America/Puerto_Rico': 'San Juan, Puerto Rico',
  'America/Santo_Domingo': 'Santo Domingo, Dominican Republic',
  'America/Guatemala': 'Guatemala City, Guatemala',
  'America/El_Salvador': 'San Salvador, El Salvador',
  'America/Managua': 'Managua, Nicaragua',
  'America/Costa_Rica': 'San José, Costa Rica',
  'America/Panama': 'Panama City, Panama',

  // South America
  'America/Sao_Paulo': 'São Paulo, Brazil',
  'America/Rio_Branco': 'Rio Branco, Brazil',
  'America/Fortaleza': 'Fortaleza, Brazil',
  'America/Recife': 'Recife, Brazil',
  'America/Bahia': 'Salvador, Brazil',
  'America/Maceio': 'Maceió, Brazil',
  'America/Campo_Grande': 'Campo Grande, Brazil',
  'America/Cuiaba': 'Cuiabá, Brazil',
  'America/Manaus': 'Manaus, Brazil',
  'America/Belem': 'Belém, Brazil',
  'America/Bogota': 'Bogotá, Colombia',
  'America/Lima': 'Lima, Peru',
  'America/Santiago': 'Santiago, Chile',
  'America/Caracas': 'Caracas, Venezuela',
  'America/Argentina/Buenos_Aires': 'Buenos Aires, Argentina',
  'America/Argentina/Cordoba': 'Córdoba, Argentina',
  'America/Argentina/Tucuman': 'Tucumán, Argentina',
  'America/Argentina/La_Rioja': 'La Rioja, Argentina',
  'America/Argentina/San_Juan': 'San Juan, Argentina',
  'America/Argentina/Jujuy': 'Jujuy, Argentina',
  'America/Argentina/Catamarca': 'Catamarca, Argentina',
  'America/Argentina/Mendoza': 'Mendoza, Argentina',
  'America/Argentina/San_Luis': 'San Luis, Argentina',
  'America/Argentina/Rio_Gallegos': 'Río Gallegos, Argentina',
  'America/Argentina/Ushuaia': 'Ushuaia, Argentina',
  'America/La_Paz': 'La Paz, Bolivia',
  'America/Asuncion': 'Asunción, Paraguay',
  'America/Montevideo': 'Montevideo, Uruguay',
  'America/Guyana': 'Georgetown, Guyana',
  'America/Paramaribo': 'Paramaribo, Suriname',

  // Europe
  'Europe/London': 'London, United Kingdom',
  'Europe/Dublin': 'Dublin, Ireland',
  'Europe/Lisbon': 'Lisbon, Portugal',
  'Europe/Madrid': 'Madrid, Spain',
  'Europe/Barcelona': 'Barcelona, Spain',
  'Europe/Paris': 'Paris, France',
  'Europe/Brussels': 'Brussels, Belgium',
  'Europe/Amsterdam': 'Amsterdam, Netherlands',
  'Europe/Luxembourg': 'Luxembourg City, Luxembourg',
  'Europe/Berlin': 'Berlin, Germany',
  'Europe/Munich': 'Munich, Germany',
  'Europe/Hamburg': 'Hamburg, Germany',
  'Europe/Copenhagen': 'Copenhagen, Denmark',
  'Europe/Stockholm': 'Stockholm, Sweden',
  'Europe/Oslo': 'Oslo, Norway',
  'Europe/Helsinki': 'Helsinki, Finland',
  'Europe/Rome': 'Rome, Italy',
  'Europe/Milan': 'Milan, Italy',
  'Europe/Vatican': 'Vatican City, Holy See',
  'Europe/Zurich': 'Zurich, Switzerland',
  'Europe/Geneva': 'Geneva, Switzerland',
  'Europe/Vienna': 'Vienna, Austria',
  'Europe/Prague': 'Prague, Czech Republic',
  'Europe/Warsaw': 'Warsaw, Poland',
  'Europe/Budapest': 'Budapest, Hungary',
  'Europe/Belgrade': 'Belgrade, Serbia',
  'Europe/Bucharest': 'Bucharest, Romania',
  'Europe/Sofia': 'Sofia, Bulgaria',
  'Europe/Athens': 'Athens, Greece',
  'Europe/Istanbul': 'Istanbul, Turkey',
  'Europe/Moscow': 'Moscow, Russia',
  'Europe/Kaliningrad': 'Kaliningrad, Russia',
  'Europe/Samara': 'Samara, Russia',
  'Europe/Volgograd': 'Volgograd, Russia',
  'Europe/Kiev': 'Kyiv, Ukraine',
  'Europe/Chisinau': 'Chisinau, Moldova',
  'Europe/Riga': 'Riga, Latvia',
  'Europe/Tallinn': 'Tallinn, Estonia',
  'Europe/Vilnius': 'Vilnius, Lithuania',
  'Europe/Minsk': 'Minsk, Belarus',

  // Asia
  'Asia/Istanbul': 'Istanbul, Turkey',
  'Asia/Jerusalem': 'Jerusalem, Israel',
  'Asia/Beirut': 'Beirut, Lebanon',
  'Asia/Damascus': 'Damascus, Syria',
  'Asia/Amman': 'Amman, Jordan',
  'Asia/Baghdad': 'Baghdad, Iraq',
  'Asia/Riyadh': 'Riyadh, Saudi Arabia',
  'Asia/Kuwait': 'Kuwait City, Kuwait',
  'Asia/Qatar': 'Doha, Qatar',
  'Asia/Dubai': 'Dubai, UAE',
  'Asia/Abu_Dhabi': 'Abu Dhabi, UAE',
  'Asia/Muscat': 'Muscat, Oman',
  'Asia/Tehran': 'Tehran, Iran',
  'Asia/Baku': 'Baku, Azerbaijan',
  'Asia/Yerevan': 'Yerevan, Armenia',
  'Asia/Tbilisi': 'Tbilisi, Georgia',
  'Asia/Tashkent': 'Tashkent, Uzbekistan',
  'Asia/Ashgabat': 'Ashgabat, Turkmenistan',
  'Asia/Dushanbe': 'Dushanbe, Tajikistan',
  'Asia/Bishkek': 'Bishkek, Kyrgyzstan',
  'Asia/Almaty': 'Almaty, Kazakhstan',
  'Asia/Karachi': 'Karachi, Pakistan',
  'Asia/Lahore': 'Lahore, Pakistan',
  'Asia/Kolkata': 'Mumbai, India',
  'Asia/Delhi': 'New Delhi, India',
  'Asia/Calcutta': 'Kolkata, India',
  'Asia/Chennai': 'Chennai, India',
  'Asia/Bangalore': 'Bangalore, India',
  'Asia/Hyderabad': 'Hyderabad, India',
  'Asia/Colombo': 'Colombo, Sri Lanka',
  'Asia/Kathmandu': 'Kathmandu, Nepal',
  'Asia/Katmandu': 'Katmandu, Asia',
  'Asia/Dhaka': 'Dhaka, Bangladesh',
  'Asia/Thimphu': 'Thimphu, Bhutan',
  'Asia/Shanghai': 'Shanghai, China',
  'Asia/Beijing': 'Beijing, China',
  'Asia/Chongqing': 'Chongqing, China',
  'Asia/Harbin': 'Harbin, China',
  'Asia/Urumqi': 'Urumqi, China',
  'Asia/Hong_Kong': 'Hong Kong, China',
  'Asia/Taipei': 'Taipei, Taiwan',
  'Asia/Macau': 'Macau, China',
  'Asia/Tokyo': 'Tokyo, Japan',
  'Asia/Osaka': 'Osaka, Japan',
  'Asia/Seoul': 'Seoul, South Korea',
  'Asia/Pyongyang': 'Pyongyang, North Korea',
  'Asia/Singapore': 'Singapore, Singapore',
  'Asia/Kuala_Lumpur': 'Kuala Lumpur, Malaysia',
  'Asia/Manila': 'Manila, Philippines',
  'Asia/Bangkok': 'Bangkok, Thailand',
  'Asia/Ho_Chi_Minh': 'Ho Chi Minh City, Vietnam',
  'Asia/Hanoi': 'Hanoi, Vietnam',
  'Asia/Jakarta': 'Jakarta, Indonesia',
  'Asia/Phnom_Penh': 'Phnom Penh, Cambodia',
  'Asia/Vientiane': 'Vientiane, Laos',
  'Asia/Yangon': 'Yangon, Myanmar',
  'Asia/Ulaanbaatar': 'Ulaanbaatar, Mongolia',

  // Africa
  'Africa/Cairo': 'Cairo, Egypt',
  'Africa/Algiers': 'Algiers, Algeria',
  'Africa/Tunis': 'Tunis, Tunisia',
  'Africa/Tripoli': 'Tripoli, Libya',
  'Africa/Casablanca': 'Casablanca, Morocco',
  'Africa/Dakar': 'Dakar, Senegal',
  'Africa/Lagos': 'Lagos, Nigeria',
  'Africa/Abidjan': 'Abidjan, Ivory Coast',
  'Africa/Accra': 'Accra, Ghana',
  'Africa/Addis_Ababa': 'Addis Ababa, Ethiopia',
  'Africa/Nairobi': 'Nairobi, Kenya',
  'Africa/Kampala': 'Kampala, Uganda',
  'Africa/Dar_es_Salaam': 'Dar es Salaam, Tanzania',
  'Africa/Khartoum': 'Khartoum, Sudan',
  'Africa/Johannesburg': 'Johannesburg, South Africa',
  'Africa/Cape_Town': 'Cape Town, South Africa',
  'Africa/Durban': 'Durban, South Africa',
  'Africa/Harare': 'Harare, Zimbabwe',
  'Africa/Luanda': 'Luanda, Angola',
  'Africa/Kinshasa': 'Kinshasa, DR Congo',
  'Africa/Lubumbashi': 'Lubumbashi, DR Congo',
  'Africa/Mogadishu': 'Mogadishu, Somalia',
  'Africa/Maputo': 'Maputo, Mozambique',
  'Africa/Windhoek': 'Windhoek, Namibia',
  'Africa/Lusaka': 'Lusaka, Zambia',
  'Africa/Kigali': 'Kigali, Rwanda',

  // Oceania
  'Australia/Sydney': 'Sydney, Australia',
  'Australia/Melbourne': 'Melbourne, Australia',
  'Australia/Brisbane': 'Brisbane, Australia',
  'Australia/Adelaide': 'Adelaide, Australia',
  'Australia/Perth': 'Perth, Australia',
  'Australia/Darwin': 'Darwin, Australia',
  'Australia/Hobart': 'Hobart, Australia',
  'Pacific/Auckland': 'Auckland, New Zealand',
  'Pacific/Wellington': 'Wellington, New Zealand',
  'Pacific/Fiji': 'Suva, Fiji',
  'Pacific/Port_Moresby': 'Port Moresby, Papua New Guinea',
  'Pacific/Honolulu': 'Honolulu, United States',
  'Pacific/Guam': 'Hagåtña, Guam',
  'Pacific/Tahiti': 'Papeete, French Polynesia',
};

/**
 * Get user location using browser's Geolocation API and reverse geocoding
 * @returns {Promise<string>} Location in "City, Country" format
 */
export const getLocationFromGeolocation = () => {
  return new Promise((resolve) => {
    // Check if geolocation is available in this browser
    if (!navigator.geolocation) {
      console.log('Geolocation not supported by this browser');
      resolve(getLocationFromTimezone());
      return;
    }

    // Try to get position with a timeout to prevent hanging
    const timeoutId = setTimeout(() => {
      console.log('Geolocation request timed out');
      resolve(getLocationFromTimezone());
    }, 5000);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        clearTimeout(timeoutId);
        try {
          const { latitude, longitude } = position.coords;
          const location = await reverseGeocode(latitude, longitude);
          resolve(location);
        } catch (error) {
          console.error('Error getting location from coordinates:', error);
          resolve(getLocationFromTimezone());
        }
      },
      (error) => {
        clearTimeout(timeoutId);
        console.error('Geolocation error:', error.message);
        resolve(getLocationFromTimezone());
      },
      { timeout: 4000, enableHighAccuracy: false, maximumAge: 600000 }
    );
  });
};

/**
 * Perform reverse geocoding using a free service
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<string>} Location in "City, Country" format
 */
async function reverseGeocode(latitude, longitude) {
  try {
    // Using the free BigDataCloud API for reverse geocoding (client-side friendly)
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );

    if (!response.ok) {
      throw new Error(`Geocoding API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.city && data.countryName) {
      return `${data.city}, ${data.countryName}`;
    } else if (data.locality && data.countryName) {
      return `${data.locality}, ${data.countryName}`;
    } else if (data.countryName) {
      return data.countryName;
    }
    return getLocationFromTimezone();
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return getLocationFromTimezone();
  }
}

/**
 * Get location based on browser timezone
 * Fallback method when geolocation is not available
 * @returns {string} Location in "City, Country" format
 */
export const getLocationFromTimezone = () => {
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!timezone) {
      return 'Unknown Location';
    }
    return (
      TIMEZONE_TO_LOCATION[timezone] ||
      inferLocationFromTimezone(timezone) ||
      'Unknown Location'
    );
  } catch (error) {
    console.error('Error getting location from timezone:', error);
    return 'Unknown Location';
  }
};

/**
 * Infer location from timezone string when not in our mapping
 * @param {string} timezone - IANA timezone string (e.g., "America/Chicago")
 * @returns {string} Best guess at location
 */
function inferLocationFromTimezone(timezone) {
  if (!timezone) return null;

  // Extract the city part
  const parts = timezone.split('/');
  if (parts.length < 2) return null;

  const region = parts[0];
  let city = parts[parts.length - 1].replace(/_/g, ' ');

  // Clean up city name
  city = city.replace(/([A-Z])/g, ' $1').trim(); // Add spaces before capitals

  // Handle region to country mapping (simplified)
  let country;
  switch (region) {
    case 'America':
      if (city.includes('Argentina')) {
        city = city.replace('Argentina/', '');
        country = 'Argentina';
      } else if (parts.includes('US')) {
        country = 'United States';
      } else if (parts[1] === 'Mexico') {
        country = 'Mexico';
      } else if (parts[1] === 'Canada') {
        country = 'Canada';
      } else if (parts[1] === 'Brazil') {
        country = 'Brazil';
      } else {
        country = 'North America';
      }
      break;
    case 'Europe':
      country = city;
      break;
    case 'Asia':
      if (parts[1] === 'India') {
        country = 'India';
      } else if (parts[1] === 'China') {
        country = 'China';
      } else if (parts[1] === 'Japan') {
        country = 'Japan';
      } else {
        country = 'Asia';
      }
      break;
    case 'Africa':
      country = 'Africa';
      break;
    case 'Australia':
      country = 'Australia';
      break;
    case 'Pacific':
      country = 'Pacific';
      break;
    default:
      country = region;
  }

  return `${city}, ${country}`;
}

/**
 * Main function to get the best available location information
 * @returns {Promise<{location: string}>} Location information
 */
export const getUserLocation = async () => {
  try {
    // Try to get location from browser geolocation API
    const location = await getLocationFromGeolocation();

    return {
      location,
    };
  } catch (error) {
    console.error('Error getting user location:', error);
    return {
      location: getLocationFromTimezone(),
    };
  }
};

// Export default function for common use case
export default getUserLocation;
