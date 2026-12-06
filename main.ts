import {readFileSync,readdirSync,mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {brotliDecompressSync} from 'node:zlib';
const b=brotliDecompressSync(readFileSync(new URL('./code.br',import.meta.url))),n=b.readUInt32LE(),wasmBytes=b.subarray(n+4);
eval(b.subarray(4,n+4).toString());
