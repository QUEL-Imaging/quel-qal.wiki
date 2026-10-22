# Interactive concentration and depth grids

Branch preview: `feature/single-well-analysis` at `5db81d4`.
Return to [single-well and grid workflows](Single-Well-and-Grid-Workflows).

RCS concentration and RDS depth targets share the well picker and grid
completion functions. Their well labels differ; obtain labels from the
matching product preset rather than reusing an RCS concentration series.

## Concentration (RCS)

![RCS well grid selection](images/concentration_rcs.png)

![RCS scripted selection and drag demonstration](images/concentration_rcs.gif)

The animation adds four row-major anchors, shows the inferred circles, and
drags an anchor to update the grid. Generated `uint16` pixels are used;
the circle intensities are illustrative, not a calibrated dilution series.

## Depth (RDS)

![RDS well grid selection](images/depth_rds.png)

![RDS scripted selection and drag demonstration](images/depth_rds.gif)

The same picker resolves a depth grid. The accompanying synthetic statistics
CSV uses the ICG depth labels 0.5–6.0 mm and Control. The GUI's coordinate
table numbers the anchors; target labels are applied when the grid is completed.

## Desktop quick start

```python
from qal import WellAnalyzer, select_concentration_grid
from qal.data import get_target_preset
from qal.util import load_grayscale_image

image = load_grayscale_image("target.tiff")
preset = get_target_preset("concentration", "icg")
# For an ICG depth target, use get_target_preset("depth", "icg").
well_ids = preset["well_ids"]
wells = select_concentration_grid(
    image, well_ids, mode="manual_live_preview", anchor_count=4,
)
if wells is not None:
    stats = WellAnalyzer(image, wells).get_stats()
    print(stats)
```

Click left-to-right along the first row, then the first well in the second
row. Four anchors constrain both row directions directly. This example is
for a desktop backend; use the session pattern below in JupyterLab.

| Mode | Coordinates | Confirmation result |
| --- | --- | --- |
| `automatic_refinement` | Each click is locally refined | Remaining grid fitted from anchors |
| `manual_live_preview` | Exact clicks, draggable markers and circle preview | Remaining grid fitted from anchors |
| `manual_coordinates` | Exact clicks, optional background Control | Only selected wells measured |

Anchor counts are 3–9. `anchor_count=None` is supported only in
`manual_coordinates`; there can be up to nine selections and the ninth
ordinary click becomes Control unless a Control was already selected.

Left-click adds an anchor. Drag a marker to reposition it. Right-click near a
marker or Delete/Backspace removes it. In manual-coordinate mode, double-click
can add a background Control. Zoom/pan interaction does not add anchors.
Enter confirms; closing early cancels. A single manually selected well needs
`manual_roi_diameter` because neighbor spacing cannot determine its size.

## JupyterLab completion

```python
from qal import complete_concentration_grid

# Run the picker above, keeping its return value as `session` rather than `wells`.
# In a later cell, after confirming in the widget:
if session.confirmed:
    wells = complete_concentration_grid(
        image, session.result, well_ids=well_ids, mode="manual_live_preview",
    )
    stats = WellAnalyzer(image, wells).get_stats()
```

## Fixed coordinates and saved selections

```python
from qal import load_concentration_selection

wells = select_concentration_grid(
    image, well_ids, mode="manual_live_preview", anchor_count=4,
    coordinates=[(60, 40), (140, 40), (220, 40), (60, 120)],
    manual_roi_diameter=40, selection_path="anchors.json", verbose=False,
)
saved = load_concentration_selection("anchors.json")
```

Coordinates are image `(x, y)` pixels, in anchor order. The numbers above apply
only to the synthetic demonstration. Reuse saved coordinates only when image
geometry matches; serialization does not register a new image automatically.

`WellAnalyzer.get_raw_stats()` measures stored mean, population standard
deviation, minimum, and maximum in each inner ROI. Its default analyzed
diameter is half the detected diameter. `get_stats()` adds baselining,
normalization and CNR only when a well is labeled `Control`. A geometric
background Control is not a separately acquired dark frame. The plotter
distinguishes the detected boundary (dashed) from the analyzed ROI (solid).
