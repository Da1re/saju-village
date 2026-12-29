/** decode 까지 기다려야 캔버스에 빈 그림이 찍히지 않는다. 그림은 같은 출처라 캔버스를 오염시키지 않는다 */
export async function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = src;
  await image.decode();

  return image;
}
