# QUEL Imaging product suite

<p align="center"><img src="images/product-kit.jpg" alt="QUEL Imaging Base ICG Reference Set with concentration, depth, and resolution targets" width="430"></p>

*[View the Base ICG Reference Set from QUEL Imaging](https://shop.quelimaging.com/products/base-icg-reference-set)*

Identify the target on its label or paperwork, then choose the analysis guide by family. Choose the matching analysis guide to run a supplied example. [QUEL Imaging directions for use and current product information](https://shop.quelimaging.com/resources/)

<table>
<thead><tr><th>Target or phantom</th><th>What it measures or provides</th><th>Analysis guide</th></tr></thead>
<tbody>
<tr>
<td align="center"><img src="images/product-rcs.jpg" alt="" width="52"><br>Reference Concentration Target (RCS)</td>
<td>Fluorescence response over a series of concentrations</td>
<td><a href="Concentration-Target-Analysis">Concentration target analysis</a></td>
</tr>
<tr>
<td align="center"><img src="images/product-rds.jpg" alt="" width="52"><br>Reference Depth Target (RDS)</td>
<td>Fluorescence response through increasing depths of tissue-mimicking material</td>
<td><a href="Depth-Target-Analysis">Depth target analysis</a></td>
</tr>
<tr>
<td align="center"><img src="images/product-rrt.jpg" alt="" width="52"><br>Reference Resolution Target (RRT)</td>
<td>Fluorescence contrast across USAF 1951 bar patterns of decreasing size</td>
<td><a href="Resolution-Target-Analysis">Resolution target analysis</a></td>
</tr>
<tr>
<td align="center"><img src="images/product-rud.jpg" alt="" width="52"><br>Reference Uniformity and Distortion Target (RUD)</td>
<td>Signal uniformity and geometric distortion across the field of view</td>
<td><a href="Uniformity-and-Distortion-Target-Analysis">Uniformity and distortion target analysis</a></td>
</tr>
<tr>
<td align="center"><img src="images/product-ret.jpg" alt="" width="52"><br>Radiometric Emitter Target (RET)</td>
<td>Signal from a stable emitter with a known wavelength and adjustable radiance</td>
<td><a href="Radiometric-Emitter-Target-Analysis">Radiometric emitter target analysis</a></td>
</tr>
<tr>
<td align="center"><img src="images/product-dr.png" alt="" width="52"><br>Depth Resolution Phantom (DR, V-wedge)</td>
<td>Signal intensity and apparent channel width as a function of depth</td>
<td><a href="Depth-Resolution-Phantom-Analysis">Depth-resolution phantom analysis</a></td>
</tr>
<tr>
<td align="center"><img src="images/product-kit.jpg" alt="" width="52"><br>Fluorescence reference sets</td>
<td>Kits containing multiple reference targets</td>
<td>Identify each piece by SKU or serial and follow its individual target guide.</td>
</tr>
<tr>
<td align="center"><img src="images/Lung_phantom.png" alt="" width="52"><br>Lung phantom</td>
<td>Fluorescence measurements across inclusions in a registered phantom image</td>
<td><a href="Lung-Phantom-Analysis">Lung phantom analysis</a></td>
</tr>
</tbody>
</table>

## Choose the right product variant

RCS, RDS, and RRT have ICG, Q800, and Q700 variants in the packaged catalog, along with historical entries. Layouts, well labels, and product identifiers can differ by variant and form factor. Use the exact identifier on your target in [Target preset lookup](Target-Preset-Lookup), and check that the returned labels and geometry match your unit before measuring. An older OTL38 concentration target uses 1–1000 nM, while the Q800 concentration preset uses 1–600 nM.

RET presets include nominal 720, 800, and 825 identifiers. Use the preset's `peak_wavelength_nm` for the catalog value, including 805 nm for Q800. The packaged catalog also includes a DR design entry and kit identifiers. The lung phantom has its own registration and analysis workflow. [v0.3.0 preset catalog](https://github.com/QUEL-Imaging/quel-qal/tree/v0.3.0/qal/data/product_presets)
