// Removes the background behind people, in the browser: the photo is never sent anywhere.
// The model (MODNet, Apache 2.0, about 25 MB) is fetched from Hugging Face the first time.

const MODEL = "Xenova/modnet";
/** Enough for a full page at over 200 dpi, without running a phone or laptop out of memory. */
const LONGEST = 2400;

async function load() {
  const { AutoModel, AutoProcessor, env } = await import("@huggingface/transformers");
  env.allowLocalModels = false;
  const [model, processor] = await Promise.all([AutoModel.from_pretrained(MODEL, { dtype: "fp32" }), AutoProcessor.from_pretrained(MODEL)]);
  return { model, processor };
}

let loaded: ReturnType<typeof load> | undefined;

/** A see-through PNG of the photo at `src` with only its people left. */
export async function removeBackground(src: string): Promise<Blob> {
  const response = await fetch(src);
  if (!response.ok) throw new Error(`photo ${response.status}`);
  const bitmap = await createImageBitmap(await response.blob(), { imageOrientation: "from-image" });
  const scale = Math.min(1, LONGEST / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // A failed download is tried again next time.
  loaded ??= load().catch((error) => {
    loaded = undefined;
    throw error;
  });
  const { model, processor } = await loaded;
  const { RawImage } = await import("@huggingface/transformers");
  const { pixel_values } = await processor(await RawImage.fromCanvas(canvas).rgb());
  const { output } = await model({ input: pixel_values });
  const mask = await RawImage.fromTensor(output[0].mul(255).to("uint8")).resize(canvas.width, canvas.height);

  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < mask.data.length; i++) pixels.data[i * 4 + 3] = Math.min(pixels.data[i * 4 + 3], mask.data[i]);
  context.putImageData(pixels, 0, 0);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("toBlob"))), "image/png"));
}
