import manifest from "../../public/images/sheshaan/asset-manifest.json";

const images = new Map(manifest.map((item) => [item.file, item]));

export function sheshaanImage(file: string) {
  const image = images.get(file);
  if (!image) throw new Error(`Missing Sheshaan image in manifest: ${file}`);
  return {
    src: `/images/sheshaan/${image.file}`,
    width: image.width,
    height: image.height,
    alt: image.alt,
  };
}
