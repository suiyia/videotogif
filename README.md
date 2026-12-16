# videotogif.net

**Free video to GIF converter and GIF tools that run in your browser.** No account, no watermark, and your files are not uploaded.

👉 **Use it: [videotogif.net](https://videotogif.net/)**

This repository is the public home of the project, for documentation, feedback and issue reports. The website source code is not published here.

## Tools

| Tool | What it does |
|---|---|
| [Video to GIF](https://videotogif.net/) | Convert MOV, WebM, MP4 and other common videos to GIF, WebM, MP4, animated WebP or APNG |
| [MP4 to GIF](https://videotogif.net/mp4-to-gif/) | Turn MP4 screen recordings and phone videos into looping GIFs |
| [GIF compressor](https://videotogif.net/gif-compressor/) | Reduce GIF file size by lowering width, frame rate and colors |
| [GIF resizer](https://videotogif.net/gif-resizer/) | Resize animated GIFs by pixels or percentage and keep the animation |
| [GIF cropper](https://videotogif.net/gif-cropper/) | Crop every frame of a GIF with a draggable selection and fixed aspect ratios |

## Key facts

- **Video input:** up to 1 GiB per file. The whole video is selected by default, and you can change the start and end freely.
- **GIF compressor input:** up to 100 MB.
- **Quality presets:** Small file (8 fps, 64 colors), Balanced (12 fps, 128 colors), High (18 fps, 256 colors).
- **Large animations:** when an export exceeds the processing budget, the output dimensions are reduced automatically. The selected time range is kept.
- **Engine:** video conversion uses [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm), downloaded the first time you export. GIF image tools run in a lightweight Web Worker.

## How privacy works

Files are read by your browser and processed on your device. They are not sent to a conversion server. You can verify this in the browser's Network panel while you convert a file. The site uses analytics for page visits and tool events, but filenames and file contents are not included. See the [privacy policy](https://videotogif.net/privacy/).

## Tips for a good GIF

- Keep it short. Three to five seconds is usually enough for a single action.
- Use 10–12 fps for screen recordings and interface demos.
- GIF supports at most 256 colors, so gradients and film footage can show banding. Animated WebP keeps more color where the destination supports it.

More in the guide: [How to turn a video into a GIF](https://videotogif.net/blog/how-to-convert-video-to-gif/).

## Video frame budget

Choose a clip duration and compare how many frames different GIF export rates will sample.

![Video frame budget cycling through three built-in examples](demo.gif)

### Run it locally

Download the repository, extract the files and open [index.html](index.html) in a browser. Edit the input, cycle through the examples or download your calculation as JSON. There is no install step or network request. The website link opens separately.

### Worked example

For a three-second clip at 12 fps the first sample is at zero and the last is at 2.917 s. The clip ends at 3 s, so it contains 36 samples. This estimate assumes constant frame spacing. An encoder may merge identical frames or adapt its output.

| Input | Example |
| --- | --- |
| Clip length in seconds, then one or more whole frame rates | `3, 8, 12, 18` |

### Use the calculation in JavaScript

[calculator.js](calculator.js) is a standalone function. It returns a summary value, a caption, column labels and table rows. Invalid input throws an error.

```js
const calculate = require('./calculator.js');
const result = calculate('3, 8, 12, 18');
console.log(result.value);
console.table(result.rows);
```

Run `node --test test.js` with Node.js 22 to check the examples and edge cases.

## Feedback

Found a bug or have a format that won't convert? [Open an issue](../../issues) and include your browser, operating system, file format, approximate file size and the error message. Please don't attach private videos.

## Credits

Built with [FFmpeg](https://ffmpeg.org/) / [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm), [gifenc](https://github.com/mattdesl/gifenc), [gifuct-js](https://github.com/matt-way/gifuct-js) and [fflate](https://github.com/101arrowz/fflate).
