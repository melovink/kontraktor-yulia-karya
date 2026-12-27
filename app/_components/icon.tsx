import collection from "../_assets/iconify-lucide.json";

export type IconName = keyof typeof collection.icons;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const { body, width = collection.width, height = collection.height } = collection.icons[name];

  // The SVG body comes from the bundled Iconify Lucide collection.
  return (
    <svg
      className="site-icon"
      viewBox={`0 0 ${width} ${height}`}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}
