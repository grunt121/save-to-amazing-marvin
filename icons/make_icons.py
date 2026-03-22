#!/usr/bin/env python3
"""Generate simple PNG icons using only Python stdlib (no dependencies)."""
import struct
import zlib

def make_png(size, r, g, b):
    """Create a solid-colour PNG of the given size."""
    def chunk(tag, data):
        c = struct.pack(">I", len(data)) + tag + data
        return c + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    sig = b"\x89PNG\r\n\x1a\n"
    ihdr = chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0))

    # Raw image data: one filter byte (0) per row, then RGB pixels
    row = b"\x00" + bytes([r, g, b] * size)
    raw = row * size
    idat = chunk(b"IDAT", zlib.compress(raw))
    iend = chunk(b"IEND", b"")
    return sig + ihdr + idat + iend

# Amazing Marvin purple #6c63ff
R, G, B = 0x6C, 0x63, 0xFF

for size, name in [(16, "icon16.png"), (48, "icon48.png"), (128, "icon128.png")]:
    with open(name, "wb") as f:
        f.write(make_png(size, R, G, B))
    print(f"Created {name} ({size}x{size})")
