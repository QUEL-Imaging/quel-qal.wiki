# Interactive concentration and depth grids

<table>
<thead><tr><th>Concentration target (RCS)</th><th>Depth target (RDS)</th></tr></thead>
<tbody><tr>
<td align="center"><img src="images/product-rcs.jpg" alt="QUEL Imaging standard ICG concentration sensitivity target" width="300"></td>
<td align="center"><img src="images/product-rds.jpg" alt="QUEL Imaging standard ICG depth sensitivity target" width="300"></td>
</tr></tbody>
</table>

*QUEL Imaging products. [Concentration target](https://shop.quelimaging.com/products/icg-concentration-sensitivity-target) · [Depth target](https://shop.quelimaging.com/products/icg-depth-sensitivity-target)*

Use the well picker when you want to guide the placement of circular measurement regions, called regions of interest (ROIs). The concentration (RCS) and depth (RDS) targets use the same picker. Their well labels and units come from the target preset. [Target preset lookup](Target-Preset-Lookup)

## Run `concentration_gui_example.py` or `depth_gui_example.py`

With `.venv` active, choose the script for your target and run it from the [repository root](Getting-Started#run-scripts-from-the-repository-root).

```text
python qal/examples/concentration_rcs/concentration_gui_example.py
python qal/examples/depth_rds/depth_gui_example.py
```

1. Open your script, keep the built-in image selected, and set `MODE = "manual_live_preview"`. Save the script and run the matching command above.
2. Click the centers of the **top-left**, **top-middle**, and **top-right** wells in that order. Each selected well is an anchor. The nine preview circles appear after the **second** click. With the default anchor count, select three wells before confirming.
3. Drag the `+` markers until the circles line up with the wells. The preview updates as you drag. To remove a marker, right-click near it or press **Delete/Backspace** to undo the last point.
4. Press **Enter** when the grid looks right. In the results overlay, dashed circles show the fitted well boundaries and solid circles show the areas used to calculate intensity.

![Concentration picker showing a nine-circle preview after two anchor clicks](images/v030-well-preview-two-anchors.png)

*The grid first appears when the second anchor is placed. Select the third well before pressing Enter.*

## Choose a selection mode

Set `MODE` near the top of the script before running it again.

| Mode | What you do | When to use it |
| --- | --- | --- |
| `manual_live_preview` | Place three centers by hand and drag them while the 3×3 preview updates. | The full target is visible and the grid is evenly spaced, with little perspective distortion. |
| `automatic_refinement` | Click inside the first three wells. After confirmation, the detector estimates each anchor's center and size from the nearby bright region, then fits the grid. | The anchor wells stand out against the background and a small placement adjustment would help. The wells should still form an evenly spaced grid. |
| `manual_coordinates` | Set `ANCHOR_COUNT = 9` for the full target, supply `MANUAL_ROI_DIAMETER` in pixels, and click all nine centers in order, including Control. | The target is skewed, distorted, or only partially visible. Each ROI stays at the position you choose. See the [manual curve workaround](#plot-a-fully-manual-selection) for the released scripts. |

![Concentration sample compared across live preview, automatic refinement, and exact manual placement](images/v030-rcs-mode-comparison.png)

![Depth sample compared across live preview, automatic refinement, and exact manual placement](images/v030-rds-mode-comparison.png)

*Top row shows the picker before you press Enter. The live preview uses solid rings for the anchors you placed and dashed rings for the predicted grid positions. Automatic refinement and manual coordinates show click markers during selection.*

*Bottom row shows the result overlay. The outer dashed circles mark the well boundaries used by the analysis. The inner solid circles mark the pixels measured. All panels use the colors and line styles rendered by QUEL-QAL on the supplied samples.*

## Selection and measurement details

- The default manual diameter is **60% of the shortest distance between selected signal anchors**, so the circle radius is **30%** of that distance. Set `MANUAL_ROI_DIAMETER` to use a known diameter in pixels. A single manual well requires it. By default, the analyzer measures the inner half of the selected diameter.
- Both grid modes fit a regularly spaced square grid that can rotate and scale with the target. If the preview misses the lower wells, choose manual coordinates. With more than three anchors, continue left to right and top to bottom.
- Refinement looks at a small area around each click, separates brighter pixels from local background, and uses the center of the connected bright region. Click inside a visible well. If the search misses the well, adjust `SEARCH_RADIUS` through the picker API. [Well Detector GUI reference](https://github.com/QUEL-Imaging/quel-qal/blob/main/doc/well_detector_gui_README.md)
- Turn off Pan or Zoom before placing points. Closing the picker with all required points placed confirms the selection. Closing an incomplete selection discards it.

### Plot a fully manual selection

The v0.3.0 concentration and depth GUI scripts can place all nine manual regions, but the sensitivity plot can stop with `KeyError: 'value'`. After setting `ANCHOR_COUNT = 9` and the diameter, add these lines to the script immediately before `analyzer = WellAnalyzer(image, wells)`. Match the indentation of that line. The mapping takes the concentration or depth number from each preset label and supplies it to the plotter.

```python
    from qal import WellDetector

    wells["value"] = wells["well"].map(WellDetector().extract_value)
```

Click the eight signal wells and the Control in preset order. The supplied ICG examples use the final position for Control. The picker marks each click, and the result overlay shows a circle centered on each marker after confirmation.

### Measure a partial target

Use `manual_coordinates` and `ANCHOR_COUNT = None` to select only the wells you can see. To add a background Control, double-click a suitable background region. If you place nine ordinary clicks without an explicit Control, the picker treats the ninth as Control.

For known locations and labels, run the following as Python code in an IDE or notebook. It measures the raw intensity in one manual well, so a full sensitivity curve and Control are unnecessary. Change the sample center and diameter for your own image.

```python
from qal import WellAnalyzer, select_wells_from_coordinates
from qal.data import cn_sample_1

image = cn_sample_1()
wells = select_wells_from_coordinates(
    image, [(1626, 915)], well_ids=["1000 nM"],
    coordinate_mode="manual", manual_roi_diameter=303,
)
print(WellAnalyzer(image, wells).get_raw_stats())
```

Without a Control, the analyzer reports raw intensities. For partial measurements, attach the correct labels to the selected locations before interpreting a sensitivity curve. For a separately acquired dark frame, use the [RET workflow](Radiometric-Emitter-Target-Analysis).

### Save and reuse a selection

The scripts save `selection.json`, `target.yaml`, the statistics, the ROI overlay, and the curve. For repeated images with the same geometry, copy the printed coordinates into `COORDINATES`. Use `load_concentration_selection()` to read a saved selection in Python. [Jupyter notebook examples](Jupyter-Notebook-Examples)

<details>
<summary>Show full picker views</summary>

- [Concentration live preview](images/v030-rcs-gui.png)
- [Depth live preview](images/v030-rds-gui.png)
- [Concentration refinement mode before confirmation](images/v030-rcs-refinement-gui.png)
- [Partial manual selection](images/v030-rcs-manual-gui.png)

</details>
