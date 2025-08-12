import PcvIcon from '@/icons/PcvIcon';
import PdfIcon from '@/icons/PdfIcon';
import PptIcon from '@/icons/PptIcon';
import WordIcon from '@/icons/WordIcon';
import ZipIcon from '@/icons/ZipIcon';
import moment from 'moment';

export const getExtensionFromFilename = (filename) => {
  const file_name = filename?.split('#_#_');
  const file_id = file_name?.[1];
  const splittedArray = file_name?.[0]?.split('.');
  return {
    file_id,
    file_name: file_name?.[0],
    extension: splittedArray[splittedArray.length - 1],
  };
};

// Helper function to extract file extension from various formats
export const getFileExtension = (file) => {
  // If file is a string, treat it as extension directly
  if (typeof file === 'string') {
    // Check if it's a MIME type
    if (file.includes('/')) {
      const mimeToExtension = {
        'application/pdf': 'pdf',
        'application/msword': 'doc',
        'application/document': 'docx',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
          'docx',
        'application/vnd.ms-excel': 'xls',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
          'xlsx',
        'application/vnd.ms-powerpoint': 'ppt',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation':
          'pptx',
        'application/zip': 'zip',
        'application/x-zip-compressed': 'zip',
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/gif': 'gif',
        'text/plain': 'txt',
      };
      return (
        mimeToExtension[file] || file.split('/')[1]?.toLowerCase() || 'unknown'
      );
    }
    // If it's already a simple extension, return as is
    return file.toLowerCase();
  }

  // If file is an object, try different properties
  if (file && typeof file === 'object') {
    // Try the type property first (should be simple extension)
    if (file.mimeType && !file.mimeType.includes('/')) {
      return file.mimeType.toLowerCase();
    }

    // Try mimeType property and convert it
    if (file.mimeType) {
      return getFileExtension(file.mimeType);
    }

    // Try type property as MIME type
    if (file.type) {
      return getFileExtension(file.type);
    }

    // Try to extract from filename
    if (file.filename || file.name) {
      const filename = file.filename || file.name;
      const extension = filename.split('.').pop()?.toLowerCase();
      return extension || 'unknown';
    }
  }

  return 'unknown';
};

export const isImage = (type) => ['png', 'jpg', 'jpeg', 'gif'].includes(type);

export const isEmptyObject = (object) => {
  return Object.keys(object).length === 0;
};

export const getCurrentTimezone = (workspaceData) => {
  return (
    workspaceData?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone
  );
};

export const formatTimeFromSeconds = (secs = 0, format = 'H:mm:ss') => {
  let formattedTime = moment.utc(secs * 1000).format(format);
  let arr = formattedTime?.split(':');
  var hours = arr?.[0];
  var minutes = arr?.[1];
  let seconds = arr?.[2];
  let returnFormat = () => {
    if (+hours < 1 && +minutes > 0) return `${pad(minutes)} mins`;
    else if (+hours > 0 && +minutes < 1) return `${pad(hours)} hr`;
    else if (+hours > 0 && +minutes > 0)
      return `${pad(hours)} hr ${pad(minutes)} mins`;
    else return `${pad(seconds)} seconds`;
  };

  function pad(num) {
    return ('0' + num).slice(-2);
  }

  return returnFormat();
};

export const remainingDaysInMonth = moment
  .duration(moment().endOf('month').diff(moment()))
  .days();

export const getRangeLabel = (
  startDate,
  endDate,
  isForCalendar = false,
  isForDealDate = false
) => {
  const dateRanges = isForDealDate
    ? getRangesForDealDatePicker()
    : getRanges(isForCalendar);

  let result = dateRanges.filter((range) => {
    return (
      moment(moment(range.value[0]).format('YYYY-MM-DD')).isSame(
        moment(startDate).format('YYYY-MM-DD')
      ) &&
      moment(moment(range.value[1]).format('YYYY-MM-DD')).isSame(
        moment(endDate).format('YYYY-MM-DD')
      )
    );
  });
  if (result.length === 0) {
    if (moment(startDate).isSame(moment(endDate))) {
      return moment(startDate).format('DD MMM YYYY');
    }
    return `${moment(startDate).format('DD MMM YYYY')} - ${moment(
      endDate
    ).format('DD MMM YYYY')}`;
  }
  return result[0].label;
};

export const dateWithinRange = (date, selectedRange) => {
  return (
    moment(date).isSame(selectedRange?.startDate, 'day') ||
    (moment(date).isAfter(selectedRange?.startDate, 'day') &&
      moment(date).isBefore(selectedRange?.endDate, 'day')) ||
    moment(date).isSame(selectedRange?.endDate, 'day')
  );
};

//To filter calendar data
export const filteredDataByDate = (data) =>
  Object.values(
    data?.reduce((acc, obj) => {
      acc[obj.action_at] = acc[obj.action_at] || {
        id: obj.id,
        action_at: obj.action_at,
        created_at: obj.created_at,
        status: obj.status,
        tasks: [],
      };

      if (obj.created_at > acc[obj.action_at].created_at) {
        acc[obj.action_at].status = obj.status;
      }

      if (obj.task) {
        acc[obj.action_at].tasks.push(obj.task);
      }

      return acc;
    }, {})
  );

const getRanges = (condition) => {
  let ranges = [
    {
      label: condition ? 'Month Start to Till Yesterday' : 'Till Yesterday',
      value: [moment().startOf('month'), moment().subtract(1, 'days')],
    },
    {
      label: condition
        ? 'Yesterday'
        : moment().subtract(1, 'days').format('DD MMM, YYYY'),
      value: [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
    },
    {
      label: condition
        ? 'Day Before Yesterday'
        : moment().subtract(2, 'days').format('DD MMM, YYYY'),
      value: [moment().subtract(2, 'days'), moment().subtract(2, 'days')],
    },
    {
      label: 'Today',
      value: [moment(), moment()],
    },
    {
      label: 'Tomorrow',
      value: [moment().add(1, 'days'), moment().add(1, 'days')],
    },
    {
      label: condition ? 'Next 7 days till month end' : 'Next 7 days',
      value: condition
        ? [
            moment(),
            moment().add(
              remainingDaysInMonth < 7 ? remainingDaysInMonth : 6,
              'days'
            ),
          ]
        : [moment(), moment().add(6, 'days')],
    },
    {
      label: condition ? 'Next 15 Days Till Month End' : 'Next 15 days',
      value: condition
        ? [
            moment(),
            moment().add(
              remainingDaysInMonth < 15 ? remainingDaysInMonth : 14,
              'days'
            ),
          ]
        : [moment(), moment().add(14, 'days')],
    },
    {
      label: 'Last 3 Days',
      value: [moment().subtract(2, 'days'), moment()],
    },
    {
      label: 'Last 7 Days',
      value: [moment().subtract(6, 'days'), moment()],
    },
    {
      label: 'Last 15 Days',
      value: [moment().subtract(14, 'days'), moment()],
    },
    {
      label: 'Last 30 Days',
      value: [moment().subtract(29, 'days'), moment()],
    },
    {
      label: 'Last 60 Days',
      value: [moment().subtract(59, 'days'), moment()],
    },
    {
      label: 'Last 90 Days',
      value: [moment().subtract(89, 'days'), moment()],
    },
    {
      label: 'Next 30 Days',
      value: [moment(), moment().add(29, 'days')],
    },
    {
      label: 'Next 60 Days',
      value: [moment(), moment().add(59, 'days')],
    },
    {
      label: 'Next 90 Days',
      value: [moment(), moment().add(89, 'days')],
    },

    {
      label: 'Last Month',
      value: [
        moment().subtract(1, 'months').startOf('month'),
        moment().subtract(1, 'months').endOf('month'),
      ],
    },
    {
      label: 'This Month',
      value: [moment().startOf('month'), moment().endOf('month')],
    },
    {
      label: 'Next Month',
      value: [
        moment().add(1, 'months').startOf('month'),
        moment().add(1, 'months').endOf('month'),
      ],
    },
  ];

  return ranges;
};

const getRangesForDealDatePicker = () => {
  let ranges = [
    {
      label: 'Previous Month',
      value: [
        moment().subtract(1, 'months').startOf('month'),
        moment().subtract(1, 'months').endOf('month'),
      ],
    },

    {
      label: 'Last 15 Days',
      value: [moment().subtract(14, 'days'), moment()],
    },
    {
      label: 'Last 7 Days',
      value: [moment().subtract(6, 'days'), moment()],
    },
    {
      label: 'Last 15 Days',
      value: [moment().subtract(14, 'days'), moment()],
    },
    {
      label: 'Last 30 Days',
      value: [moment().subtract(29, 'days'), moment()],
    },
    {
      label: 'Last 60 Days',
      value: [moment().subtract(59, 'days'), moment()],
    },
    {
      label: 'Last 90 Days',
      value: [moment().subtract(89, 'days'), moment()],
    },
    {
      label: 'This Month',
      value: [moment().startOf('month'), moment().endOf('month')],
    },
  ];

  return ranges;
};

export const validateEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};

export const getAvatar = (name) => {
  const avatarStr = (name_str) => {
    const splitStr = name_str?.trim().split(' ');
    const avatar =
      splitStr?.length > 1
        ? splitStr?.[0].charAt(0) + splitStr?.[1].charAt(0)
        : splitStr?.[0].charAt(0) + splitStr?.[0].charAt(1);
    return avatar?.toUpperCase();
  };

  return Boolean(name) || (name && name?.trim())?.length < 3
    ? avatarStr(name)
    : 'AT';
};

export const getFirstName = (name) => {
  const firstNameStr = (name_str) => {
    const splitStr = name_str?.trim().split(' ');
    const firstName = splitStr?.length > 1 ? splitStr[0] : splitStr[1];
    return firstName;
  };
  return Boolean(name) || (name && name?.trim())?.length < 1
    ? firstNameStr(name)
    : 'Admin';
};

export const getIconByFileType = (filetype) => {
  // console.log(filetype);

  // Extract proper extension using our helper
  const extension = getFileExtension(filetype);

  return (
    {
      pdf: <PdfIcon />,
      docx: <WordIcon />,
      doc: <WordIcon />,
      zip: <ZipIcon />,
      ppt: <PptIcon />,
      pptx: <PptIcon />,
      xls: <WordIcon />, // Using WordIcon for Excel files
      xlsx: <WordIcon />, // Using WordIcon for Excel files
      txt: <PcvIcon />,
    }[extension] || <PcvIcon />
  );
};

export const getConvertedFileSize = (fileSizeInBytes) => {
  let convertedFileSize = fileSizeInBytes;
  let result = '';
  convertedFileSize = fileSizeInBytes / 1024;
  result = `${convertedFileSize.toFixed(2)} KB`;
  if (convertedFileSize >= 1024) {
    convertedFileSize = convertedFileSize / 1024;
    result = `${convertedFileSize.toFixed(2)} MB`;
  }

  return result;
};

export const getProfileItems = (role) => {
  return [
    {
      key: 'profile',
      label: `${role} Profile`,
      default: true,
      icon: <UserIcon />,
    },
    { key: 'calendar', label: `${role} Calendar`, icon: <CalendarIcon /> },
  ];
};

export const useWindowDimensions = () => {
  const getWindowDimensions = () => {
    const { innerWidth: width, innerHeight: height } = window;
    return {
      width,
      height,
    };
  };
  const [windowDimensions, setWindowDimensions] = useState(
    getWindowDimensions()
  );
  useLayoutEffect(() => {
    function handleResize() {
      setWindowDimensions(getWindowDimensions());
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowDimensions;
};

export const getTimezone = () => {
  var aryIannaTimeZones = [
    'Europe/Andorra',
    'Asia/Dubai',
    'Asia/Kabul',
    'Europe/Tirane',
    'Asia/Yerevan',
    'Antarctica/Casey',
    'Antarctica/Davis',
    'Antarctica/DumontDUrville', // https://bugs.chromium.org/p/chromium/issues/detail?id=928068
    'Antarctica/Mawson',
    'Antarctica/Palmer',
    'Antarctica/Rothera',
    'Antarctica/Syowa',
    'Antarctica/Troll',
    'Antarctica/Vostok',
    'America/Argentina/Buenos_Aires',
    'America/Argentina/Cordoba',
    'America/Argentina/Salta',
    'America/Argentina/Jujuy',
    'America/Argentina/Tucuman',
    'America/Argentina/Catamarca',
    'America/Argentina/La_Rioja',
    'America/Argentina/San_Juan',
    'America/Argentina/Mendoza',
    'America/Argentina/San_Luis',
    'America/Argentina/Rio_Gallegos',
    'America/Argentina/Ushuaia',
    'Pacific/Pago_Pago',
    'Europe/Vienna',
    'Australia/Lord_Howe',
    'Antarctica/Macquarie',
    'Australia/Hobart',
    'Australia/Currie',
    'Australia/Melbourne',
    'Australia/Sydney',
    'Australia/Broken_Hill',
    'Australia/Brisbane',
    'Australia/Lindeman',
    'Australia/Adelaide',
    'Australia/Darwin',
    'Australia/Perth',
    'Australia/Eucla',
    'Asia/Baku',
    'America/Barbados',
    'Asia/Dhaka',
    'Europe/Brussels',
    'Europe/Sofia',
    'Atlantic/Bermuda',
    'Asia/Brunei',
    'America/La_Paz',
    'America/Noronha',
    'America/Belem',
    'America/Fortaleza',
    'America/Recife',
    'America/Araguaina',
    'America/Maceio',
    'America/Bahia',
    'America/Sao_Paulo',
    'America/Campo_Grande',
    'America/Cuiaba',
    'America/Santarem',
    'America/Porto_Velho',
    'America/Boa_Vista',
    'America/Manaus',
    'America/Eirunepe',
    'America/Rio_Branco',
    'America/Nassau',
    'Asia/Thimphu',
    'Europe/Minsk',
    'America/Belize',
    'America/St_Johns',
    'America/Halifax',
    'America/Glace_Bay',
    'America/Moncton',
    'America/Goose_Bay',
    'America/Blanc-Sablon',
    'America/Toronto',
    'America/Nipigon',
    'America/Thunder_Bay',
    'America/Iqaluit',
    'America/Pangnirtung',
    'America/Atikokan',
    'America/Winnipeg',
    'America/Rainy_River',
    'America/Resolute',
    'America/Rankin_Inlet',
    'America/Regina',
    'America/Swift_Current',
    'America/Edmonton',
    'America/Cambridge_Bay',
    'America/Yellowknife',
    'America/Inuvik',
    'America/Creston',
    'America/Dawson_Creek',
    'America/Fort_Nelson',
    'America/Vancouver',
    'America/Whitehorse',
    'America/Dawson',
    'Indian/Cocos',
    'Europe/Zurich',
    'Africa/Abidjan',
    'Pacific/Rarotonga',
    'America/Santiago',
    'America/Punta_Arenas',
    'Pacific/Easter',
    'Asia/Shanghai',
    'Asia/Urumqi',
    'America/Bogota',
    'America/Costa_Rica',
    'America/Havana',
    'Atlantic/Cape_Verde',
    'America/Curacao',
    'Indian/Christmas',
    'Asia/Nicosia',
    'Asia/Famagusta',
    'Europe/Prague',
    'Europe/Berlin',
    'Europe/Copenhagen',
    'America/Santo_Domingo',
    'Africa/Algiers',
    'America/Guayaquil',
    'Pacific/Galapagos',
    'Europe/Tallinn',
    'Africa/Cairo',
    'Africa/El_Aaiun',
    'Europe/Madrid',
    'Africa/Ceuta',
    'Atlantic/Canary',
    'Europe/Helsinki',
    'Pacific/Fiji',
    'Atlantic/Stanley',
    'Pacific/Chuuk',
    'Pacific/Pohnpei',
    'Pacific/Kosrae',
    'Atlantic/Faroe',
    'Europe/Paris',
    'Europe/London',
    'Asia/Tbilisi',
    'America/Cayenne',
    'Africa/Accra',
    'Europe/Gibraltar',
    'America/Godthab',
    'America/Danmarkshavn',
    'America/Scoresbysund',
    'America/Thule',
    'Europe/Athens',
    'Atlantic/South_Georgia',
    'America/Guatemala',
    'Pacific/Guam',
    'Africa/Bissau',
    'America/Guyana',
    'Asia/Hong_Kong',
    'America/Tegucigalpa',
    'America/Port-au-Prince',
    'Europe/Budapest',
    'Asia/Jakarta',
    'Asia/Pontianak',
    'Asia/Makassar',
    'Asia/Jayapura',
    'Europe/Dublin',
    'Asia/Jerusalem',
    'Asia/Kolkata',
    'Indian/Chagos',
    'Asia/Baghdad',
    'Asia/Tehran',
    'Atlantic/Reykjavik',
    'Europe/Rome',
    'America/Jamaica',
    'Asia/Amman',
    'Asia/Tokyo',
    'Africa/Nairobi',
    'Asia/Bishkek',
    'Pacific/Tarawa',
    'Pacific/Enderbury',
    'Pacific/Kiritimati',
    'Asia/Pyongyang',
    'Asia/Seoul',
    'Asia/Almaty',
    'Asia/Qyzylorda',
    'Asia/Qostanay', // https://bugs.chromium.org/p/chromium/issues/detail?id=928068
    'Asia/Aqtobe',
    'Asia/Aqtau',
    'Asia/Atyrau',
    'Asia/Oral',
    'Asia/Beirut',
    'Asia/Colombo',
    'Africa/Monrovia',
    'Europe/Vilnius',
    'Europe/Luxembourg',
    'Europe/Riga',
    'Africa/Tripoli',
    'Africa/Casablanca',
    'Europe/Monaco',
    'Europe/Chisinau',
    'Pacific/Majuro',
    'Pacific/Kwajalein',
    'Asia/Yangon',
    'Asia/Ulaanbaatar',
    'Asia/Hovd',
    'Asia/Choibalsan',
    'Asia/Macau',
    'America/Martinique',
    'Europe/Malta',
    'Indian/Mauritius',
    'Indian/Maldives',
    'America/Mexico_City',
    'America/Cancun',
    'America/Merida',
    'America/Monterrey',
    'America/Matamoros',
    'America/Mazatlan',
    'America/Chihuahua',
    'America/Ojinaga',
    'America/Hermosillo',
    'America/Tijuana',
    'America/Bahia_Banderas',
    'Asia/Kuala_Lumpur',
    'Asia/Kuching',
    'Africa/Maputo',
    'Africa/Windhoek',
    'Pacific/Noumea',
    'Pacific/Norfolk',
    'Africa/Lagos',
    'America/Managua',
    'Europe/Amsterdam',
    'Europe/Oslo',
    'Asia/Kathmandu',
    'Pacific/Nauru',
    'Pacific/Niue',
    'Pacific/Auckland',
    'Pacific/Chatham',
    'America/Panama',
    'America/Lima',
    'Pacific/Tahiti',
    'Pacific/Marquesas',
    'Pacific/Gambier',
    'Pacific/Port_Moresby',
    'Pacific/Bougainville',
    'Asia/Manila',
    'Asia/Karachi',
    'Europe/Warsaw',
    'America/Miquelon',
    'Pacific/Pitcairn',
    'America/Puerto_Rico',
    'Asia/Gaza',
    'Asia/Hebron',
    'Europe/Lisbon',
    'Atlantic/Madeira',
    'Atlantic/Azores',
    'Pacific/Palau',
    'America/Asuncion',
    'Asia/Qatar',
    'Indian/Reunion',
    'Europe/Bucharest',
    'Europe/Belgrade',
    'Europe/Kaliningrad',
    'Europe/Moscow',
    'Europe/Simferopol',
    'Europe/Kirov',
    'Europe/Astrakhan',
    'Europe/Volgograd',
    'Europe/Saratov',
    'Europe/Ulyanovsk',
    'Europe/Samara',
    'Asia/Yekaterinburg',
    'Asia/Omsk',
    'Asia/Novosibirsk',
    'Asia/Barnaul',
    'Asia/Tomsk',
    'Asia/Novokuznetsk',
    'Asia/Krasnoyarsk',
    'Asia/Irkutsk',
    'Asia/Chita',
    'Asia/Yakutsk',
    'Asia/Khandyga',
    'Asia/Vladivostok',
    'Asia/Ust-Nera',
    'Asia/Magadan',
    'Asia/Sakhalin',
    'Asia/Srednekolymsk',
    'Asia/Kamchatka',
    'Asia/Anadyr',
    'Asia/Riyadh',
    'Pacific/Guadalcanal',
    'Indian/Mahe',
    'Africa/Khartoum',
    'Europe/Stockholm',
    'Asia/Singapore',
    'America/Paramaribo',
    'Africa/Juba',
    'Africa/Sao_Tome',
    'America/El_Salvador',
    'Asia/Damascus',
    'America/Grand_Turk',
    'Africa/Ndjamena',
    'Indian/Kerguelen',
    'Asia/Bangkok',
    'Asia/Dushanbe',
    'Pacific/Fakaofo',
    'Asia/Dili',
    'Asia/Ashgabat',
    'Africa/Tunis',
    'Pacific/Tongatapu',
    'Europe/Istanbul',
    'America/Port_of_Spain',
    'Pacific/Funafuti',
    'Asia/Taipei',
    'Europe/Kiev',
    'Europe/Uzhgorod',
    'Europe/Zaporozhye',
    'Pacific/Wake',
    'America/New_York',
    'America/Detroit',
    'America/Kentucky/Louisville',
    'America/Kentucky/Monticello',
    'America/Indiana/Indianapolis',
    'America/Indiana/Vincennes',
    'America/Indiana/Winamac',
    'America/Indiana/Marengo',
    'America/Indiana/Petersburg',
    'America/Indiana/Vevay',
    'America/Chicago',
    'America/Indiana/Tell_City',
    'America/Indiana/Knox',
    'America/Menominee',
    'America/North_Dakota/Center',
    'America/North_Dakota/New_Salem',
    'America/North_Dakota/Beulah',
    'America/Denver',
    'America/Boise',
    'America/Phoenix',
    'America/Los_Angeles',
    'America/Anchorage',
    'America/Juneau',
    'America/Sitka',
    'America/Metlakatla',
    'America/Yakutat',
    'America/Nome',
    'America/Adak',
    'Pacific/Honolulu',
    'America/Montevideo',
    'Asia/Samarkand',
    'Asia/Tashkent',
    'America/Caracas',
    'Asia/Ho_Chi_Minh',
    'Pacific/Efate',
    'Pacific/Wallis',
    'Pacific/Apia',
    'Africa/Johannesburg',
  ];

  var arrList = [];
  let date = new Date();
  aryIannaTimeZones.forEach((timeZone, index) => {
    let strTime = date.toLocaleString('en-US', { timeZone: `${timeZone}` });

    arrList.push({
      text: timeZone,
      value: `${timeZone} ${strTime}`,
    });
  });
  return arrList;
};
