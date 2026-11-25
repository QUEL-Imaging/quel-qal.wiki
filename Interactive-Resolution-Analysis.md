# Interactive resolution analysis (RRT)

<p align="center"><img src="images/product-rrt.jpg" alt="QUEL Imaging ICG reference resolution target" width="320"></p>

*[View the ICG resolution target from QUEL Imaging](https://shop.quelimaging.com/products/icg-resolution-target)*

The resolution picker draws lines across the horizontal bars on a USAF 1951 chart. You can see the intensity profiles update while you place the lines. [Resolution target analysis](Resolution-Target-Analysis)

## Run `resolution_gui_example.py`

With `.venv` active, run the example from the [repository root](Getting-Started#run-scripts-from-the-repository-root).

```text
python qal/examples/resolution_rrt/resolution_gui_example.py
```

1. Keep `AUTO_CROP = True` and `MODE = "manual_live_preview"` for the built-in sample. The script opens an aligned view of the chart.
2. Follow the diagram in the picker. Click the **top-left corner of the top horizontal bar in Group 0, Element 2**. Then click the **bottom-right corner of the bottom horizontal bar in Group 0, Element 1**.
3. Drag either marker to align the three vertical lines so they cross the intended bars. The profiles and contrast estimates update while you drag.
4. Press **Enter** to confirm. If the chart cannot be aligned, set `AUTO_CROP = False` and use the mode for drawing your own lines.

## Choose a resolution mode

| Mode | What you do | When to use it |
| --- | --- | --- |
| `manual_live_preview` | Place the two corners above and drag to fine-tune them. | The chart is upright and has little distortion, either in the acquisition or after auto-crop. |
| `automatic_refinement` | Click near those same two corners and check where the markers snap. | Corners are clear, and the chart is upright with little distortion, either in the acquisition or after auto-crop. |
| `manual_line_profiles` | Place a start and end point for each line. Draw across the bars you want to measure. | The image is blurry, crooked, or too dark for auto-crop. Set `AUTO_CROP = False` if the chart could not be aligned. |
| `manual_coordinates` | Set `REGISTRATION_POINTS` or `LINE_COORDINATES` to reuse a known selection. | The chart is held in a jig or otherwise stays at a known position across images. This mode skips the picker. |

![RRT picker views for placed corners, snapped corners, and manually drawn profiles, alongside the results overlay for reused coordinates](images/v030-rrt-mode-comparison.png)

The blue, orange, and green lines measure Groups 0, 1, and 2, respectively. In the top row, the red and cyan crosses mark your two clicks. Automatic refinement adds matching rings at the snapped corners. The lower-left picker shows manually drawn lines on a tilted copy of the sample with auto-crop off. The lower-right panel shows the saved overlay on the original image when you reuse coordinates and skip the picker.

## Controls and coordinate details

- The registration modes draw **vertical** lines. They rely on the horizontal bars being level in the displayed image. When `AUTO_CROP = False`, they use the original image as it is. If auto-crop fails, the example stops and asks you to change that setting. Use manual lines across tilted bars when working on a rotated image.
- In `manual_line_profiles`, set `LINE_COUNT` from 1 to 6. Line 1 measures Group 0, line 2 measures Group 1, and so on. Click two endpoints or press and drag to draw a pair. Shift+drag constrains the line horizontally or vertically. Right-click a point to clear it. **Delete/Backspace** removes the last point.
- With saving enabled, `selection.yaml` stores the coordinates shown in the picker. With `AUTO_CROP = True`, the script maps those lines onto the original image to measure the actual pixels and draw `roi.png`. Keep the same crop setting when reusing coordinates. With `AUTO_CROP = False`, use original-image coordinates. Use saved line endpoints when repeated images require the same angled lines. [Jupyter notebook examples](Jupyter-Notebook-Examples)

<details>
<summary>Show full picker views with intensity profiles</summary>

- [Live preview](images/v030-rrt-registration.png)
- [Automatic refinement](images/v030-rrt-refinement.png)
- [Manually drawn lines](images/v030-rrt-manual-lines.png)

</details>
