# Complete photographer collection - 13 December 2026

All 103 client-supplied photographs are included once in the inline galleries.
No colour grading, retouching, generative changes, or cropping was applied.
Originals are exported to 2000px WebP for the viewer and 640px WebP thumbnails.
Rooms use the original compact composition: one large photograph and three
thumbnails. The last thumbnail has a translucent overlay and circled right arrow
that opens the remaining photographs in the fullscreen viewer. Shared-space
galleries now use this same compact layout. The cultural gallery shows three
previews with the same overlay on the last, retaining all nine photographs.
The viewer can navigate the full set in every gallery.

- La dimora: 33 exterior, entrance and shared staircase photographs.
- Servizi: 18 kitchen, dining and common-area photographs.
- Stanza del Mappamondo: 24 bedroom, entrance and private bathroom photographs.
- Stanza del Belvedere Farnese: 28 bedroom, entrance and private bathroom photographs.

`assets/img/photographer/catalogue.json` records every source image number in
display order. `01.webp` corresponds to the photographer's `1-1.jpg`, etc.
No gallery photo is repeated across pages. Page banners can reuse an appropriate
photograph; they are contextual backgrounds rather than duplicate gallery entries.

The existing open-door entrance photograph remains unchanged. The hero video,
drone film, brand assets and nine Palazzo Farnese/context photographs are unchanged.

## Verification

- All 103 source numbers are present exactly once across the four galleries.
- All 206 image exports decode correctly; the complete collection is about 16.5 MB.
- Automated browser checks passed in Chrome and WebKit at 393, 390, 768 and
  1440 pixels wide. This is browser emulation, not a physical iPhone test.
- Checked reveal/collapse, every thumbnail, full-size image loading, previous/
  next/close controls, viewer bounds, scroll unlock, preserved entrance viewer,
  no horizontal overflow, no script errors, and all five language selections.
- Mobile and desktop screenshots were reviewed for proportions and image framing.

Exterior update: all eight photos from "esterno targhe" were added. Previous
La dimora gallery positions 3 and 5 (image numbers 87 and 95) were removed
from the gallery; source originals remain untouched.

Follow-up: previous La dimora gallery position 17 (image number 89) removed.
