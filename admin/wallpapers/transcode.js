import createFFmpegCore from "./ffmpeg-core.js";
self.onmessage = async ({ data: movie }) => {
  try {
    const parts = await Promise.all(
      ["aa", "ab"].map(async (suffix) => {
        const response = await fetch("./core-" + suffix);
        if (!response.ok) throw Error();
        return response.arrayBuffer();
      }),
    );
    const ff = await createFFmpegCore({
      wasmBinary: await new Blob(parts).arrayBuffer(),
    });
    ff.FS.writeFile("input.mov", new Uint8Array(await movie.arrayBuffer()));
    ff.exec(
      "-v",
      "error",
      "-i",
      "input.mov",
      "-map",
      "0:v:0",
      "-an",
      "-map_metadata",
      "-1",
      "-t",
      "12",
      "-vf",
      "scale=450:-2,fps=30",
      "-c:v",
      "libx264",
      "-preset",
      "ultrafast",
      "-crf",
      "24",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "preview.mp4",
      "-map",
      "0:v:0",
      "-frames:v",
      "1",
      "-vf",
      "scale=-2:640",
      "-q:v",
      "3",
      "cover.jpg",
    );
    if (ff.ret !== 0) throw Error();
    self.postMessage({
      "preview.mp4": ff.FS.readFile("preview.mp4"),
      "cover.jpg": ff.FS.readFile("cover.jpg"),
    });
  } catch {
    self.postMessage(null);
  }
};
