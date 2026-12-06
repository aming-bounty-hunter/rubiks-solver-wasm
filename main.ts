import*as f from'fs';import*as z from'zlib';let b=z.brotliDecompressSync(f.readFileSync(new URL('code.br',import.meta.url))),n=b[0]|b[1]<<8,W=b.subarray(n+2);eval(''+b.subarray(2,n+2))
