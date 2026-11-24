# Depth Resolution Phantom Analysis

<p align="center"><img src="images/product-dr.png" alt="QUEL Imaging FluoFlow depth-resolution phantom with flow connectors" width="430"></p>

*FluoFlow depth-resolution phantom. [QUEL-QAL phantom reference](https://github.com/QUEL-Imaging/quel-qal/blob/v0.3.0/doc/dr_README.md#target-description)*

## Phantom description

The Depth Resolution Phantom (DR) has a channel that runs through increasing depths of tissue-mimicking material. Use it to measure signal along the channel and the apparent width of the signal at selected depths. This width is reported as **full width at half maximum (FWHM)**. [Depth-resolution method reference](https://github.com/QUEL-Imaging/quel-qal/blob/v0.3.0/doc/dr_README.md)

## Run `depth_resolution_example.py`

After [setting up QUEL-QAL](Getting-Started), run this command from the [repository root](Getting-Started#run-scripts-from-the-repository-root).

```text
python qal/examples/depth_resolution_dr/depth_resolution_example.py
```

1. Start with `dr_sample1()`. Wait for the crop window.
2. Click once on each edge of the phantom block in this order **top, bottom, left, right**. The title tells you which edge to select next. Place the borders against the block near the middle of each edge and keep the channel inside the crop.
3. Press **Enter** or close the window after the four guides appear. Review the cropped image and press **Enter** or close that window to continue.
4. Review the profiles and FWHM plot. With the default saving enabled, the four PNG files appear in `qal/examples/depth_resolution_dr/depth_resolution_example_results/`. If you supply a file path, the folder is created beside that file.

![Depth-resolution crop window showing four selected borders on sample 1](images/v030-dr-sample-1-edges.png)

*The red guides mark the selected phantom borders. This figure was rendered with scripted crop points on the built-in sample.*

## Compare the three built-in examples

Open `qal/examples/depth_resolution_dr/depth_resolution_example.py` and leave one `IMAGE_PATH` assignment active. Change the sample and configuration, then rerun the command. Save or rename the first result folder before changing built-in samples if you want to keep their outputs side by side.

| Example | Configuration | What to look for |
| --- | --- | --- |
| `dr_sample1()` | `CUSTOM_DIMENSIONS = False` | Standard 30 × 45 mm phantom. Ten profiles span 1–6 mm. |
| `dr_sample2()` | `CUSTOM_DIMENSIONS = False` | As normalized signal drops below 2%, the FWHM plot includes a marker for that depth. |
| `dr_sample3()` | `CUSTOM_DIMENSIONS = True` | Custom 35 × 50 mm phantom, with 1.3–7.3 mm depths and channel descent from 6 to 44 mm along its length. |

![Sample 1 fluorescence intensity plotted along the channel](images/v030-dr-sample-1-channel.png)

*Sample 1. The intensity profile follows the channel along the length of the phantom.*

![Sample 2 FWHM versus depth with the 2 percent intensity marker](images/v030-dr-sample-2-fwhm.png)

*Sample 2. The dotted marker shows where the normalized intensity falls below 2% for the illustrated crop.*

![Sample 3 intensity spread profiles measured across the channel at ten depths](images/v030-dr-sample-3-spread.png)

*Sample 3. Each curve is measured perpendicular to the channel at a different depth. The crops and plots are example results. Border placement affects the pixel-to-millimeter conversion.*

<!-- Figure placeholder: paired control/reference crops with the same channel row and direction marked. -->

## Use your own phantom image

Set `IMAGE_PATH` to your file. Confirm the phantom dimensions and check that the four borders enclose the channel before interpreting the plots.

## Advanced channel settings

In the custom-dimensions example, `ROTATE_IMAGE_90` switches the image axes for a vertical channel. `DepthAnalyzer.get_profiles()` uses `channel_distance_from_top` to choose the channel row in the horizontal crop. This is a fraction from 0 at the top to 1 at the bottom, with 0.5 selecting the center. When analyzing a dim control and its matching reference, use the same crop geometry and explicitly set `flip_horizontal` in both calls so depth increases in the same direction. [Repository sample settings](https://github.com/QUEL-Imaging/quel-qal/blob/v0.3.0/doc/depth_resolution_examples.md)
