// utils.js
export const formatType = (type) => {
  if (!type) return "";
  return type
    .split("_")               // split by underscore
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize
    .join(" ");               // join with space
};