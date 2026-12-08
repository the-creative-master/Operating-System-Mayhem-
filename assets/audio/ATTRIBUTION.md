# Arch Linux encounter — music credit

**Work:** Nocturne in A-flat major, Op. 32 No. 2, by Frédéric Chopin.
**Performance:** Olga Gurevich, piano. **Publisher/source collection:** Musopen.

**License used for redistribution: [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).**

- [IMSLP recording listing, file #474378, performer and CC BY 4.0 notice](https://imslp.org/wiki/Nocturnes,_Op.32_(Chopin,_Fr%C3%A9d%C3%A9ric))
- [Download mirror, pinned commit](https://github.com/alexyang-2026/postcards-home/blob/a3f9a74fd2ae357438c789a95604f442e87983af/assets/audio/chopin_nocturnes/chopin_nocturne_32_2.mp3)
- [Mirror's attribution and license notice](https://github.com/alexyang-2026/postcards-home/blob/a3f9a74fd2ae357438c789a95604f442e87983af/LICENSES.md)
- Collection named in the MP3 tags: *Musopen: The Complete Works of Frédéric Chopin*.

`chopin-op32-no2.mp3` was downloaded from GitHub's blob API. **No audio edits or transcoding were made here; only the filename was changed.** The accompanying game choreography does not imply endorsement by the performer, publisher or mirror maintainer.

## Integrity

- Bytes: **6,925,312**
- SHA-1: `9fd17398cc369dc75cfab4eb97dc4f4f16196383`
- SHA-256: `38f0ace7ab60216dfd1c5f39fbd9e0ebdf060070c9c15e00c7522c3ecf8970e6`
- Git blob ID: `04a2cd2d43d2c626852f6610b6fc07df0c3862ec`
- MP3: 48,000 Hz, stereo, VBR; metadata reports **343.155667 seconds**.

An earlier proposed Wikimedia copy was listed as CC0 and had a different checksum. **This file is not asserted to be byte-identical to that copy.** We use the CC BY 4.0 attribution published by IMSLP and the mirror, rather than relying on the other file's CC0 label.

## Reproduce the download

```sh
gh api repos/alexyang-2026/postcards-home/git/blobs/04a2cd2d43d2c626852f6610b6fc07df0c3862ec --jq .content \
  | base64 -d > assets/audio/chopin-op32-no2.mp3
sha256sum assets/audio/chopin-op32-no2.mp3
```
