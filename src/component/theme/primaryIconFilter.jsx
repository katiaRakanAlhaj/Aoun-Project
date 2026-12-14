// Paints any image icon with the primary color of the current mode, whatever its own color is.
// Used by the classes icon-primary (always) and icon-dark-primary (dark mode only) in dark.css
const PrimaryIconFilter = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <filter id="primary-icon" colorInterpolationFilters="sRGB">
      <feFlood style={{ floodColor: "var(--text-primary)" }} />
      <feComposite in2="SourceAlpha" operator="in" />
    </filter>
  </svg>
);

export default PrimaryIconFilter;
