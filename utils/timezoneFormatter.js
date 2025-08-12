import momentz from 'moment-timezone';

export function getTimeByTimezone(
  timestamp,
  timezone = 'Asia/Kathmandu',
  format = 'hh:mm A'
) {
  return momentz(timestamp ?? 1718846100000)
    .tz(timezone)
    ?.format(format);
}

export function getDateByTimezone(
  timestamp,
  timezone = 'Asia/Kathmandu',
  format = 'YYYY-MM-DD'
) {
  return momentz(timestamp).tz(timezone)?.format(format);
}

export function getReportingTime(
  time = '07:00:00 AM',
  timezone = 'Asia/Kathmandu'
) {
  let hours = time?.split(':')?.[0];
  let minutes = time?.split(':')[1]?.split(' ')[0];
  let meridiem = time?.split(' ')?.[0];

  if (meridiem == 'PM') {
    hours = +hours + 12;
  }

  let zoned_time = momentz.tz(timezone).startOf('day');
  let epoch_unix = zoned_time
    .set({ hour: hours, minute: minutes, second: 0 })
    .unix();
  let moment_tz = momentz(epoch_unix * 1000).tz(timezone);
  // let moment_raw = momentz(epoch_unix * 1000)
  //   .tz(timezone)
  //   .format('YYYY-MM-DD HH:mm:ss');

  return {
    epoch: epoch_unix,
    moment_raw: moment_tz,
    zoned_time,
    moment_tz,
  };
}

export function ListTimeZones() {
  // List canonical time zone names: [ 'Africa/Abidjan', ... ]
  const timeZones = momentz.tz.names();
  const options = [];
  const optionsObject = {};
  for (let i = 10; i < timeZones?.length; i++) {
    options.push({ [`${timeZones[i]}`]: timeZones[i].replace('/', ', ') });
    optionsObject[timeZones[i]] = timeZones[i].replace('/', ', ');
  }

  return { timeZones, options, optionsObject };
}
