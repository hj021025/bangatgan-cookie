// 순수 JavaScript ISO/IEC 18004 QR Code SVG 생성기 (Byte Mode, ECC Level M, Version 1~7)
// 외부 네트워크나 라이브러리 없이 오프라인에서도 스마트폰 카메라로 즉시 스캔 가능한 QR SVG를 생성합니다.

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(ecCount);
  for (const byte of data) {
    const factor = byte ^ res[0];
    res.copyWithin(0, 1);
    res[ecCount - 1] = 0;
    if (factor !== 0) {
      for (let i = 0; i < ecCount; i++) {
        res[i] ^= gfMul(gen[i + 1], factor);
      }
    }
  }
  return res;
}

// Version 1~7, ECC Level M 파라미터
// [totalDataCodewords, ecPerBlock, blocksGroup1, dataPerBlock1, blocksGroup2, dataPerBlock2, alignmentPositions]
const VERSION_M_SPECS = {
  1: { totalData: 16, ecPerBlock: 10, g1: [1, 16], g2: [0, 0], align: [] },
  2: { totalData: 28, ecPerBlock: 16, g1: [1, 28], g2: [0, 0], align: [6, 18] },
  3: { totalData: 44, ecPerBlock: 26, g1: [1, 44], g2: [0, 0], align: [6, 22] },
  4: { totalData: 64, ecPerBlock: 18, g1: [2, 32], g2: [0, 0], align: [6, 26] },
  5: { totalData: 86, ecPerBlock: 24, g1: [2, 43], g2: [0, 0], align: [6, 30] },
  6: { totalData: 108, ecPerBlock: 16, g1: [4, 27], g2: [0, 0], align: [6, 34] },
  7: { totalData: 124, ecPerBlock: 18, g1: [4, 31], g2: [0, 0], align: [6, 22, 38] },
};

// ECC Level M (00) + Mask 0..7 에 대한 BCH(15,5) 포맷 비트 (이미 0x5412 XOR 적용됨)
const FORMAT_BITS_M = [
  0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0,
];

// Version 7 정보 비트 (Golay(18,6))
const VERSION_INFO_7 = 0x07c94;

function chooseVersion(byteLen) {
  for (let v = 1; v <= 7; v++) {
    // Byte mode header: 4 bits mode + 8 bits len = 12 bits + 4 bits terminator = 2 bytes overhead
    const capacityBytes = VERSION_M_SPECS[v].totalData - 2;
    if (byteLen <= capacityBytes) return v;
  }
  return 7;
}

function buildCodewords(bytes, version) {
  const spec = VERSION_M_SPECS[version];
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  // Mode: Byte (0100)
  pushBits(0b0100, 4);
  const maxBytes = spec.totalData - 2;
  const sliced = bytes.slice(0, maxBytes);
  pushBits(sliced.length, 8);
  for (const b of sliced) pushBits(b, 8);

  const maxBits = spec.totalData * 8;
  const terminator = Math.min(4, maxBits - bits.length);
  pushBits(0, terminator);
  while (bits.length % 8 !== 0) bits.push(0);

  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    data.push(b);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (data.length < spec.totalData) {
    data.push(padBytes[padIdx % 2]);
    padIdx++;
  }

  // 블록 분할 & Reed-Solomon 생성
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  const [b1, l1] = spec.g1;
  const [b2, l2] = spec.g2;
  for (let i = 0; i < b1; i++) {
    const blk = data.slice(offset, offset + l1);
    offset += l1;
    dataBlocks.push(blk);
    ecBlocks.push(Array.from(rsEncode(blk, spec.ecPerBlock)));
  }
  for (let i = 0; i < b2; i++) {
    const blk = data.slice(offset, offset + l2);
    offset += l2;
    dataBlocks.push(blk);
    ecBlocks.push(Array.from(rsEncode(blk, spec.ecPerBlock)));
  }

  // 인터리빙
  const finalBytes = [];
  const maxBlockLen = Math.max(l1, l2);
  for (let i = 0; i < maxBlockLen; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) finalBytes.push(blk[i]);
    }
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const ec of ecBlocks) {
      finalBytes.push(ec[i]);
    }
  }
  return finalBytes;
}

function buildMatrix(text) {
  const utf8 = new TextEncoder().encode(text);
  const version = chooseVersion(utf8.length);
  const spec = VERSION_M_SPECS[version];
  const size = version * 4 + 17;
  const codewords = buildCodewords(utf8, version);

  const modules = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunc = (r, c, val) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      modules[r][c] = val ? 1 : 0;
      isFunc[r][c] = 1;
    }
  };

  // Finder patterns + separators
  const placeFinder = (top, left) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = top + r;
        const cc = left + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const inCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFunc(rr, cc, inOuter && (onBorder || inCenter));
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Alignment patterns
  const pos = spec.align;
  for (let i = 0; i < pos.length; i++) {
    for (let j = 0; j < pos.length; j++) {
      const r = pos[i];
      const c = pos[j];
      if (isFunc[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setFunc(r + dr, c + dc, dark);
        }
      }
    }
  }

  // Reserve format info areas & dark module
  for (let i = 0; i < 9; i++) {
    if (!isFunc[8][i]) setFunc(8, i, 0);
    if (!isFunc[i][8]) setFunc(i, 8, 0);
  }
  for (let i = size - 8; i < size; i++) {
    setFunc(8, i, 0);
    setFunc(i, 8, 0);
  }
  setFunc(size - 8, 8, 1);

  // Version 7 version info bits
  if (version === 7) {
    for (let i = 0; i < 18; i++) {
      const bit = (VERSION_INFO_7 >> i) & 1;
      const r = Math.floor(i / 3);
      const c = size - 11 + (i % 3);
      setFunc(r, c, bit);
      setFunc(c, r, bit);
    }
  }

  // Place data bits in zigzag
  const bitStream = [];
  for (const byte of codewords) {
    for (let i = 7; i >= 0; i--) bitStream.push((byte >> i) & 1);
  }
  let bitIdx = 0;
  let goingUp = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const row = goingUp ? size - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = col - dx;
        if (isFunc[row][c]) continue;
        modules[row][c] = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
      }
    }
    goingUp = !goingUp;
  }

  // Mask 0 ((r + c) % 2 === 0) 적용 및 포맷 정보 삽입 (명확하고 안정적인 마스킹)
  const maskId = 2; // c % 3 === 0 -> 시각적 균형 및 스캔 안정성 우수
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!isFunc[r][c] && c % 3 === 0) {
        modules[r][c] ^= 1;
      }
    }
  }

  const fmt = FORMAT_BITS_M[maskId];
  const fmtCoords1 = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  const fmtCoords2 = [
    [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8],
    [size - 5, 8], [size - 6, 8], [size - 7, 8], [8, size - 8],
    [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4],
    [8, size - 3], [8, size - 2], [8, size - 1],
  ];
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >> (14 - i)) & 1;
    const [r1, c1] = fmtCoords1[i];
    const [r2, c2] = fmtCoords2[i];
    modules[r1][c1] = bit;
    modules[r2][c2] = bit;
  }

  return modules;
}

export function createQrSvg(text, { fg = "#2B2018", bg = "#FFFDF9", quiet = 3 } = {}) {
  const matrix = buildMatrix(text);
  const n = matrix.length;
  const total = n + quiet * 2;
  let path = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c] === 1) {
        path += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="방앗간쿠키집 QR 코드">
    <rect width="${total}" height="${total}" fill="${bg}" rx="2"/>
    <path d="${path}" fill="${fg}"/>
  </svg>`;
}
