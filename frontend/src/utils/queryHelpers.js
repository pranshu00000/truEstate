import qs from 'query-string';

export function readQuery() {
  const q = qs.parse(window.location.search);
  return q;
}

export function writeQuery(params) {
  const newQ = qs.stringify(params, { skipNull: true, skipEmptyString: true, arrayFormat: 'comma' });
  const url = `${window.location.pathname}?${newQ}`;
  window.history.pushState({}, '', url);
}
