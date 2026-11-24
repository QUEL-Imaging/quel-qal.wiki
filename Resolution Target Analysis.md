# Reference Resolution Target Analysis

<p align="center"><img src="images/product-rrt.jpg" alt="QUEL Imaging ICG resolution target with its USAF 1951 chart" width="360"></p>

*[View the ICG resolution target from QUEL Imaging](https://shop.quelimaging.com/products/icg-resolution-target)*

## Target Description

The Reference Resolution Target (RRT) uses a negative USAF 1951 chart with a fluorescent backing. Its groups and elements contain bars of different sizes. QUEL-QAL draws line profiles across these bars and calculates contrast as a function of spatial frequency. The standard three profiles cross horizontal bars, assessing resolution in the direction perpendicular to those bars. To measure the other direction, acquire a second image with the target rotated relative to the imaging system. [QUEL Imaging resolution target user guide](https://shop.quelimaging.com/resources/)

## Run `resolution_gui_example.py`

Run the released example from the [repository root](Getting-Started#run-scripts-from-the-repository-root) after [setting up QUEL-QAL](Getting-Started).

```text
python qal/examples/resolution_rrt/resolution_gui_example.py
```

Leave `res_sample_1()` and `AUTO_CROP = True` for the first run. The crop helps you place the two registration points. The analysis samples the original image. Use [Interactive resolution analysis](Interactive-Resolution-Analysis) for the exact corners, manual line placement, and saved selections. To work in a browser, use the RRT entry in [Jupyter notebooks](Jupyter-Notebook-Examples).

<p align="center"><img src="images/v030-rrt-fluorescence-crop.png" alt="Grayscale fluorescence image of the automatically aligned USAF 1951 chart, with no lines overlaid" width="370"></p>

*Automatically aligned fluorescence crop from the supplied sample. This is the view used to place the lines.*

## Review your results

Check that each line crosses the intended bars and the labeled peaks and troughs follow the signal. Compare the contrast values with the dashed threshold line. With `SAVE_RESULTS = True`, the sample run writes `selection.yaml`, `roi.png`, `line_profiles.png`, `percentage_contrast.png`, and `percentage_contrast.csv` in `qal/examples/resolution_rrt/resolution_gui_example_results/`. With your own file path, the results folder is beside the input image.

![Measured line profiles and peak and trough markers for the built-in RRT sample](images/v030-rrt-profiles.png)

![Percentage contrast versus spatial frequency with the 26 percent threshold](images/v030-rrt-contrast.png)

*These plots were exported by the v0.3.0 example after scripted registration on the built-in RRT acquisition.* [Original-image ROI overlay](images/v030-rrt-roi.png)

## Technical reference

<details>
<summary>How the chart is aligned and contrast is calculated</summary>

## Methodology

### Step 1 - Select lines across the chart

`RrtROI.crop_resolution_target()` aligns the chart to a USAF 1951 template. The crop stores the mapping back to the image you loaded. `select_rrt_lines()` places the standard profiles from two registration points or accepts lines drawn individually. For your own image, set `IMAGE_PATH`. If automatic alignment fails, set `AUTO_CROP = False` and draw the measurement lines on the original image using `manual_line_profiles`.

### Step 2 - Calculate contrast

For each bar element, `RrtAnalyzer` identifies intensity peaks and troughs along the profile and computes Michelson contrast. For a peak and trough with intensities $I_{max}$ and $I_{min}$, the contrast is

$$
\mathrm{Contrast}(\%) = 100\,\frac{I_{max}-I_{min}}{I_{max}+I_{min}}.
$$

The result table gives the group, element, spatial frequency in line pairs per millimeter, line width in micrometers, and percentage contrast. The example uses a 26% threshold to report the smallest feature that meets its criterion. Change `RESOLUTION_THRESHOLD` if your protocol calls for a different percentage.

For the detector parameters and Python API, see the [v0.3.0 RRT method reference](https://github.com/QUEL-Imaging/quel-qal/blob/v0.3.0/doc/resolution_rrt_README.md).

</details>
