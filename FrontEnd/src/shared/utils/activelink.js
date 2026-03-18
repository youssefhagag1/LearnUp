const activeLink = ({ isActive }) => ({
  color: isActive ? 'var(--maincolor)' : 'var(--navcolor)',
  textDecoration: 'none',
  fontSize: "15px",
  fontWeight: "500",
  padding: "14px 12px",
});
export default activeLink;