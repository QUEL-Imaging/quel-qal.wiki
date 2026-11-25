# Radiometric Emitter Target Analysis

<p align="center"><img src="images/product-ret.jpg" alt="QUEL Imaging radiometric emitter target with circular light aperture" width="330"></p>

*[View the radiometric emitter target from QUEL Imaging](https://shop.quelimaging.com/products/radiometric-emitter-target-ret)*

## Target description

The Radiometric Emitter Target (RET) provides a stable light source with a known peak wavelength and adjustable radiance. QUEL-QAL measures the signal in one circular region of interest (ROI). With a matching dark frame, it also reports the dark-subtracted mean and contrast-to-noise ratio (CNR). [QUEL Imaging RET user guide](https://shop.quelimaging.com/resources/)

## Run `ret_gui_example.py`

After [setting up QUEL-QAL](Getting-Started), run this command from the [repository root](Getting-Started#run-scripts-from-the-repository-root).

```text
python qal/examples/radiometric_emitter_ret/ret_gui_example.py
```

1. Keep the default sample light and dark frames for the first run.
2. In the selection window, click inside the bright, circular emitter on the **light frame**. The default `automatic_refinement` mode searches near the click for the emitter center and diameter. Drag the `+` to adjust the starting point, or right-click it to remove it.
3. Press **Enter** to confirm. Read the resulting center, diameter, and statistics in the terminal, then inspect the ROI overlay. The solid circle is the analyzed region. The dashed circle is the full selected emitter.
4. Open `qal/examples/radiometric_emitter_ret/ret_gui_example_results/` for `roi.png` and `stats.csv`.

![RET picker after selecting the emitter on sample light frame 1](images/v030-ret-gui.png)

*The v0.3.0 selection figure rendered after a scripted click on the built-in light frame.*

<!-- Figure placeholder: close-up of the manually placed RET marker and explicit diameter, with the optional background region visible. -->

## Choose how to locate the emitter

| Mode | What to set or do |
| --- | --- |
| `automatic_refinement` | Click near the emitter center. Adjust `SEARCH_RADIUS` in pixels if the local search needs a different neighborhood. |
| `manual_coordinates` | Set `MANUAL_ROI_DIAMETER` to the full selected diameter in pixels. Click its exact center or set `COORDINATES` to one `(x, y)` pair to bypass the picker. |
| `automatic_detection` | Leave `COORDINATES = None`. The example detects circular candidates and uses the brightest well. Inspect the saved overlay to verify which feature it selected. |

![RET mode comparison showing the picker before confirmation and the measured ROI for all three modes](images/v030-ret-mode-comparison.png)

The top row shows where to click on the same light frame. Click near the center for automatic refinement, or place the crosshair at the exact center for manual coordinates. Automatic detection goes straight to the result. In the bottom row, the dashed circle marks the selected emitter boundary and the inner solid circle marks the area measured.

The script prints `COORDINATES` after analysis. Reuse it when the emitter is held in a jig or stays at the same pixel position across light frames. Use the same image orientation and dimensions. In manual mode, you can double-click a background area to print its statistics separately. Only a dark frame provides the dark baseline used for the RET result.

## Use your own images

Set `IMAGE_PATH` to the light acquisition and `DARK_FRAME_PATH` to its matching dark acquisition. Use the same exposure, gain, crop, binning, and image dimensions for both. Set `DARK_FRAME_PATH = None` if you only need the raw light-frame measurements. The same center and measurement diameter are used in both frames.

<details>
<summary>How the measurements are calculated</summary>

- `REGION_OF_WELL_TO_ANALYZE = 0.5` measures the central half of the selected diameter.
- Baselined mean is the light ROI mean minus the dark ROI mean. The result can be negative.
- CNR is the baselined mean divided by the dark ROI population standard deviation. The default pass threshold is `CNR_THRESHOLD = 3.0`. When dark noise is zero, CNR is undefined and the threshold check fails.

</details>

![Measured light-frame ROI with the selected boundary and the smaller area used for statistics](images/v030-ret-roi.png)

*ROI from the GUI example on sample pair 1. The CSV includes the light and dark means, dark standard deviation, baselined mean, CNR, and pass flag.* [Example CSV](images/v030-ret-measured-stats.csv)

## Run `ret_light_frame_automatic_analysis_example.py`

```text
python qal/examples/radiometric_emitter_ret/ret_light_frame_automatic_analysis_example.py
```

The automatic script starts with `ret_sample_1_lf()` and `ret_sample_1_df()`. For the other built-in acquisition, import `ret_sample_2_lf` and `ret_sample_2_df` from `qal.data` in the script and use them together. For light-only analysis, set `DARK_FRAME_PATH = None`. The CSV then contains the location and raw light-frame measurements. Baselining and CNR require a dark frame.

![Automatically detected ROI on built-in RET sample light frame 2](images/v030-ret-sample-2-roi.png)

*ROI from the automatic workflow on sample pair 2.* [Light-only example CSV](images/v030-ret-light-only-stats.csv)

Set `SAVE_RESULTS = False` to skip files. `SAVE_SOURCE_IMAGES = True` optionally copies the built-in samples with the results. For user-supplied paths, the results folder is beside the light frame. See [Jupyter notebooks](Jupyter-Notebook-Examples) for the notebook workflow and the [RET method reference](https://github.com/QUEL-Imaging/quel-qal/blob/v0.3.0/doc/radiometric_emitter_ret_README.md) for programmatic analysis and synthetic testing.
