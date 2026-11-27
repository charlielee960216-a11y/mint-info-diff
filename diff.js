// Compare NUT settings as data; never contact a mint.
function settings(raw) {
  const doc = JSON.parse(raw, (key, value) => {
    if (typeof value === 'number' && (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER)) {
      throw Error('Number outside the supported range at ' + key + '. The comparison was stopped to avoid rounding.');
    }
    return value;
  });
  if (!doc || Array.isArray(doc) || typeof doc !== 'object' || !doc.nuts || Array.isArray(doc.nuts) || typeof doc.nuts !== 'object') throw Error('Expected a /v1/info object with a nuts map.');
  const rows = new Map();
  function stable(value) {
    if (Array.isArray(value)) return value.map(stable);
    if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(k => [k, stable(value[k])]));
    return value;
  }
  function put(path, value) {
    const key = JSON.stringify(path);
    if (rows.has(key)) throw Error('Duplicate setting: ' + path.join(' / '));
    rows.set(key, JSON.stringify(stable(value)));
  }
  for (const field of ['name','version','pubkey','motd','max_array_length']) if(Object.hasOwn(doc,field)) put([field],doc[field]);
  for (const [number,config] of Object.entries(doc.nuts)) {
    if (!/^\d+$/.test(number) || !config || typeof config !== 'object' || Array.isArray(config)) throw Error('Invalid NUT entry: '+number);
    const prefix = ['NUT-'+number];
    put(prefix,'advertised');
    for (const [key,value] of Object.entries(config)) {
      if (key === 'methods' && ['4','5'].includes(number)) {
        if (!Array.isArray(value)) throw Error('Expected a methods list for '+prefix[0]);
        put([...prefix,key],value.length);
        for (const method of value) {
          if (!method || typeof method.method!=='string' || typeof method.unit!=='string') throw Error('Method and unit required for '+prefix[0]);
          put([...prefix,key,method.method,method.unit],method);
        }
      } else put([...prefix,key],value);
    }
  }
  return rows;
}
function changes(before,after) {
  const a=settings(before), b=settings(after);
  return [...new Set([...a.keys(),...b.keys()])].sort().filter(k=>a.get(k)!==b.get(k)).map(k=>[JSON.parse(k).join(' / '),a.get(k)??'Absent',b.get(k)??'Absent']);
}

if (typeof module !== 'undefined' && module.exports) module.exports = { changes };
