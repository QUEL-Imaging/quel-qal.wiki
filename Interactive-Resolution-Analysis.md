# Interactive resolution analysis (RRT)

Branch preview: `feature/single-well-analysis` at `5db81d4`.
Return to [single-well and grid workflows](Single-Well-and-Grid-Workflows).

![RRT registration and live line profiles](images/resolution_rrt.png)

![RRT scripted registration and drag demonstration](images/resolution_rrt.gif)

These captures use the packaged USAF template, not an acquisition from an
imaging device. The real selection session computes and updates the displayed
profiles, peaks, troughs and contrast while a registration marker moves.

## Registration workflow

```python
from qal import select_rrt_lines
from qal.util import load_grayscale_image

image = load_grayscale_image("resolution_target.tiff")
selection = select_rrt_lines(
    image, mode="manual_live_preview", selection_path="rrt-selection.json",
)
if selection is not None:
    print(selection.group_coordinates)
```

This is a desktop example. In JupyterLab/ipympl, keep the returned session and
read `session.result` after confirmation instead. The guide in the window
shows the two corners: the top-left of Group 0 Element 2's top bar, then the
bottom-right of Group 0 Element 1's bottom bar. Drag either marker to align it;
the standard three lines and their profiles update together. Right-click
clears a marker, Delete undoes the last selection, and Enter confirms.

| Mode | Interaction |
| --- | --- |
| `automatic_refinement` | Two registration clicks, refined to nearby Harris corners |
| `manual_live_preview` | Two exact registration markers with live profiles |
| `manual_line_profiles` | Start/end pairs for 1–6 lines; line 1 is Group 0, line 2 is Group 1, etc. |
| `manual_coordinates` | Supply coordinates and skip the window |

In manual-line mode, Shift+drag keeps a line vertical. Even groups cross
elements 2–6 and odd groups cross elements 1–6. Registration modes always
produce three standard lines. Supplying registration points or explicit line
coordinates bypasses the GUI in every mode.

## Fixed geometry

```python
selection = select_rrt_lines(
    image, mode="manual_coordinates",
    registration_points=[(55, 77), (203, 215)],
)
```

These example coordinates describe the template, not an arbitrary new image.
Coordinates remain in the image frame. When using a straightened
`ResolutionTargetCrop` to place profiles, map the selection back with
`selection_to_source` before measuring the source image.

The analyzer treats a flat-topped bar as one peak at its center and merges
shallow oscillations using `min_swing`, defaulting to 5% of the profile range.
This reduces extra extrema from quantized samples. It is not a guarantee that
every bar is resolved correctly: inspect alignment and profiles, especially
for small, saturated, distorted or low-contrast patterns.

Feature matching tries BRISK, AKAZE, ORB, SIFT and affine SIFT. The branch uses
`opencv-contrib-python` for the OpenCV 5 feature-factory layout. Tests exercise
the installed BRISK/AKAZE/ORB/SIFT factories and expected descriptor types.
