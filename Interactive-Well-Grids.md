# Interactive concentration and depth grids

The Reference Concentration Target (RCS) and Reference Depth Target (RDS) share a well picker. Their labels describe different quantities. Use the concentration or depth preset that matches the target. [Target preset lookup](Target-Preset-Lookup)

## Complete a grid with live preview

From the repository root, run the example for your target with the environment active.

```text
python qal/examples/concentration_rcs/concentration_gui_example.py
python qal/examples/depth_rds/depth_gui_example.py
```

1. Wait for the sample image and the coordinate table. In the default `manual_live_preview` mode, the clicks are the centers used to fit the grid.
2. Left-click the top-left, top-middle, and top-right well centers, in that order. These are the default three anchors. As the markers appear, check that the preview circles line up with the remaining wells.
3. Drag a `+` to move it. Right-click near a marker or press **Delete/Backspace** to remove a selection. If you used the toolbar to zoom or pan, turn that mode off before resuming selection.
4. Press **Enter** to confirm. Closing the window with a complete selection also confirms it. Closing before the required points are placed discards the selection.
5. Inspect the final ROI overlay and the curve. The dashed circles show detected or estimated boundaries. The solid circles show the smaller regions used for analysis. Check the well labels and the Control before interpreting the curve.

![Concentration sample 1 with three anchors and the inferred grid](images/v030-rcs-gui.png)

*The RCS example after the third anchor was dragged into position.*

![Depth sample 1 with three anchors and the inferred grid](images/v030-rds-gui.png)

*The RDS example uses the same selection order and labels the finished grid by depth. Both figures were rendered from scripted interactions with the v0.3.0 picker.*

The following animations illustrate adding and adjusting a fourth anchor. They use synthetic images from the earlier GUI demonstration.

- [Concentration grid animation](images/concentration_rcs.gif)
- [Depth grid animation](images/depth_rds.gif)

## Choose a well selection mode

Change `MODE` near the top of the script to choose a different workflow. Start a new run after changing it.

| Mode | What the clicks do | Result |
| --- | --- | --- |
| `manual_live_preview` | Place exact centers and drag them to improve the preview. | The completed grid. |
| `automatic_refinement` | Start a local search near each click to estimate the center and diameter. | The completed grid, based on the refined anchors. |
| `manual_coordinates` | Use the selected centers as the measurement locations. | Only the selected regions. An optional background Control adds control-dependent metrics. |

For grid completion, set `ANCHOR_COUNT` from 3 to 9. For four anchors, select the first row in order and then the left well in the second row. Additional anchors continue left to right, then top to bottom. To refine a click, start inside a clearly visible well and adjust `SEARCH_RADIUS` in pixels if the search misses the feature.

![Automatic refinement mode with three RCS anchors before confirmation](images/v030-rcs-refinement-gui.png)

<!-- Figure placeholder: refinement status after confirmation on a slower image, with the resulting refined positions visible. -->

## Measure a partial target

In `manual_coordinates` mode, you can set `ANCHOR_COUNT = None` to select up to nine total regions. For a single well, supply `MANUAL_ROI_DIAMETER` in pixels because there is no neighbor spacing from which to estimate the size. To mark a background Control, double-click a suitable background region. With free-count selection, the ninth ordinary click becomes Control if you have not added one.

![One manually placed well with its explicit diameter on the concentration sample](images/v030-rcs-manual-gui.png)

<!-- Figure placeholder: a partial selection with one measurement and a double-clicked background Control. -->

Without a region labeled `Control`, `WellAnalyzer` returns raw intensity statistics. To measure and print a single well, start with the built-in image and run this Python code. Use the actual center and diameter when you change images.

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

The released concentration/depth curve examples expect numeric well labels. A free-count selection that reaches the plotter without a `value` column can fail with `KeyError: 'value'`. Use the raw-statistics workflow above for a single measurement, or run the full-grid example for a sensitivity curve. A background Control is a region in the target image. A matched dark frame is a separate acquisition used by [RET analysis](Radiometric-Emitter-Target-Analysis).

## Save and reuse a selection

The released GUI scripts save `selection.json` with the anchor positions, `target.yaml` with target metadata, `stats.csv`, `roi.png`, and a sensitivity-curve PNG. Copy the printed `COORDINATES` into the script settings to rerun on the same image geometry without opening the picker. Programmatic workflows can also use `load_concentration_selection()`. For notebook selection and confirmation, follow [Jupyter notebooks](Jupyter-Notebook-Examples). [Well Detector GUI reference](https://github.com/QUEL-Imaging/quel-qal/blob/v0.3.0/doc/well_detector_gui_README.md)
