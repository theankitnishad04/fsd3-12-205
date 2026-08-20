

import { mkdir } from "fs/promises";

await mkdir ("upload/resume", { recursive: true});
await mkdir ("/upload/images");

//Remove directory

await rm("uploads",{recursive: true});