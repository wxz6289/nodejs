function compareVersion(v1, v2) {}

function parseVersion(v) {
  v = v.replce(/[^\d\.]/g, "");
  return v.split(/\./);
}
