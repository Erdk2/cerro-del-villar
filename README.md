# Cerro del Villar · Rebuilding a Lost Phoenician Island

*2,600 years ago, Phoenician sailors built a town on an island at the mouth of the Guadalhorce River, in what is now Málaga, Spain. Today the island is gone, buried under river silt and farmland. This project brings it back to the screen.*

## About

In the 8th century BC, Phoenician traders from the eastern Mediterranean founded a town on a small island in the Guadalhorce estuary. They built houses, workshops and markets, made pottery, and traded wine and fish across the sea. Centuries of river sediment later swallowed the coastline, and the island disappeared into the plain.

**Cerro del Villar** is an open, static website that brings decades of excavation work together into a single interactive experience:

- 🗺️ **Interactive map** of excavation sectors, trenches and campaigns.
- 🎬 **AI-generated reconstructions**: images and cinematic fly-throughs of the island as it may have looked around 650 BC, created with Google Gemini and Google Flow from the published evidence.
- 🔎 **Research files** that follow the evidence, from a single amphora to animal bones and flood layers, and state clearly what is known, what is inferred and what remains uncertain.
- 📚 **Source catalogue** linking each claim to the published research.

## Disclaimer

The reconstructions are **visual hypotheses**, not archaeological findings. They do not replace the scientific publications or the official excavation reports, which should be consulted at their original sources.

This repository **does not include any third-party copyrighted material**: no books, articles or reports in PDF, and no published plates, photographs, plans or drawings. Those works are cited with their reference and their public link. Because the private working copies are not published, some references appear without a link and the site's full-text search is empty.

The research files themselves are written in Spanish.

## Languages

The home page and the map are available in English (`/en.html`, `/mapa-en.html`) and Spanish. The detailed research files are currently in Spanish.

## Contributing

Contributions are welcome: translations, corrections to the research files, new sources, and improvements to the viewer. See the open issues labelled **good first issue**, or open a new issue to discuss a change.

## License

Code: MIT (`LICENSE`). Original texts, data and reconstructions: CC BY 4.0 (`LICENSE-CONTENT.md`). Third-party works cited keep their own licenses.

## Running locally

It is a static site. To view it locally:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Credits

The excavation campaigns, reports and publications cited belong to their authors and institutions (University of Málaga, Junta de Andalucía and others), as stated in each file.
