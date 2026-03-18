const getTimeAgo = (date) => {
  const diff = Date.now() - new Date(date).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);

  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours} Hours ago`;
  return `${days} Day ago`;
};
export default getTimeAgo;