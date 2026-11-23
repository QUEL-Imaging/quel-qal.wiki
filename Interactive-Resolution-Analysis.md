# Interactive resolution analysis (RRT)

The RRT picker places line profiles on a USAF 1951 chart. Use it to check where each line crosses the bars before measuring contrast. For the contrast method and saved outputs, see [Resolution target analysis](Resolution-Target-Analysis).

## Place registration markers

1. Run `python qal/examples/resolution_rrt/resolution_gui_example.py` from the [repository root](Getting-Started#run-scripts-from-the-repository-root) with the environment active. The default `AUTO_CROP = True` straightens the chart for selection.
2. Place the first marker at the **top-left corner of the top bar of Group 0, Element 2**. Place the second at the **bottom-right corner of the bottom bar of Group 0, Element 1**. Use the chart diagram in the window for orientation.
3. Drag each marker until it sits on its intended corner. The three lines, the sampled intensity profiles, and the contrast estimates update together.
4. Press **Enter** when both markers are in place. Closing a finished selection also confirms it. Closing before all points are placed discards it.

![RRT built-in sample with registration corners, projected lines, and live profiles](images/v030-rrt-registration.png)

*The v0.3.0 picker on the cropped built-in RRT acquisition after scripted clicks. The profile plots sample the corresponding original-image pixels.*

[See the earlier drag demonstration on the USAF template](images/resolution_rrt.gif).

## Choose a mode

| Mode | Interaction |
| --- | --- |
| `manual_live_preview` | Place two exact registration markers and adjust them while watching the profiles. |
| `automatic_refinement` | Click near the two corners. The markers snap to nearby Harris corners and the three standard lines follow. |
| `manual_line_profiles` | Click a start and end point for each line, or drag to set a pair. Choose 1–6 lines with `LINE_COUNT`. Line 1 is Group 0, line 2 is Group 1, and so on. |
| `manual_coordinates` | Set either `REGISTRATION_POINTS` or `LINE_COORDINATES` to reuse a selection and skip the GUI. |

In manual-line mode, Shift+drag constrains the line to a horizontal or vertical direction. Drag an endpoint to adjust it. Right-click near a marker to clear it or use **Delete/Backspace** to remove the last point. Toggle off the toolbar's zoom or pan before placing points.

![Three manually drawn profiles with endpoints and live measurements](images/v030-rrt-manual-lines.png)

![RRT automatic refinement mode with markers on the two chart corners](images/v030-rrt-refinement.png)

<!-- Figure placeholder: close-up of before-and-after corner snapping on a rotated acquisition. -->

## Reuse coordinates and verify the frame

With saving enabled, the script writes `selection.yaml`. Coordinates in that file refer to the image displayed in the picker. With `AUTO_CROP = True`, the script maps the selected lines back to the original image before analysis and draws the exported `roi.png` there. Reuse selection coordinates with the same crop and image geometry. If you set `AUTO_CROP = False`, use coordinates in the original image instead. For the notebook controls, see [Jupyter notebooks](Jupyter-Notebook-Examples).
