# QUEL Imaging product suite

<p align="center"><img src="images/product-kit.jpg" alt="QUEL Imaging Base ICG Reference Set with concentration, depth, and resolution targets" width="430"></p>

*[View the Base ICG Reference Set from QUEL Imaging](https://shop.quelimaging.com/products/base-icg-reference-set)*

Identify the target on its label or paperwork, then choose the analysis guide by family. Choose the matching analysis guide to run a supplied example. [QUEL Imaging directions for use and current product information](https://shop.quelimaging.com/resources/)

| Target or phantom | What it measures or provides | Analysis guide |
| --- | --- | --- |
| Reference Concentration Target (RCS) | Fluorescence response over a series of concentrations | [Concentration target analysis](Concentration-Target-Analysis) |
| Reference Depth Target (RDS) | Fluorescence response through increasing depths of tissue-mimicking material | [Depth target analysis](Depth-Target-Analysis) |
| Reference Resolution Target (RRT) | Fluorescence contrast across USAF 1951 bar patterns of decreasing size | [Resolution target analysis](Resolution-Target-Analysis) |
| Reference Uniformity and Distortion Target (RUD) | Signal uniformity and geometric distortion across the field of view | [Uniformity and distortion target analysis](Uniformity-and-Distortion-Target-Analysis) |
| Radiometric Emitter Target (RET) | Signal from a stable emitter with a known wavelength and adjustable radiance | [Radiometric emitter target analysis](Radiometric-Emitter-Target-Analysis) |
| Depth Resolution Phantom (DR, V-wedge) | Signal intensity and apparent channel width as a function of depth | [Depth-resolution phantom analysis](Depth-Resolution-Phantom-Analysis) |
| Fluorescence reference sets | Kits containing multiple reference targets | Identify each piece by SKU or serial and follow its individual target guide. |
| Lung phantom | Fluorescence measurements across inclusions in a registered phantom image | [Lung phantom analysis](Lung-Phantom-Analysis) |

## Choose the right product variant

RCS, RDS, and RRT have ICG, Q800, and Q700 variants in the packaged catalog, along with historical entries. Layouts, well labels, and product identifiers can differ by variant and form factor. Use the exact identifier on your target in [Target preset lookup](Target-Preset-Lookup), and check that the returned labels and geometry match your unit before measuring. An older OTL38 concentration target uses 1–1000 nM, while the Q800 concentration preset uses 1–600 nM.

RET presets include nominal 720, 800, and 825 identifiers. Use the preset's `peak_wavelength_nm` for the catalog value, including 805 nm for Q800. The packaged catalog also includes a DR design entry and kit identifiers. The lung phantom has its own registration and analysis workflow. [v0.3.0 preset catalog](https://github.com/QUEL-Imaging/quel-qal/tree/v0.3.0/qal/data/product_presets)
