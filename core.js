(function (global) {
  'use strict';

  function statusAt(item, now = Date.now()) {
    const time = new Date(now).getTime();
    if (item.end && time >= Date.parse(item.end)) return 'past';
    if (item.closed || (item.registrationEnd && time > Date.parse(item.registrationEnd))) return 'closed';
    if (item.registrationStart && time < Date.parse(item.registrationStart)) return 'scheduled';
    return item.registrationEnd ? 'open' : 'check';
  }

  function roleMatch(role, gender) {
    if (role.gender && gender && role.gender !== gender) return 'excluded';
    return 'review';
  }

  function matchesOpportunity(item, filters, now) {
    const { query, origin, gender, type, status } = filters;
    const content = [item.title, item.organizer, ...(item.keywords || []), ...(item.description || [])]
      .join(' ').toLocaleLowerCase();
    const words = (query || '').toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    return words.every(word => content.includes(word))
      && (!type || item.type === type)
      && (!status || statusAt(item, now) === status)
      && (!origin || !item.audience?.length || item.audience.includes(origin))
      && (!gender || !item.roles?.length || item.roles.some(role => roleMatch(role, gender) !== 'excluded'));
  }

  const api = { matchesOpportunity, roleMatch, statusAt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.SolunteerCore = api;
})(globalThis);
