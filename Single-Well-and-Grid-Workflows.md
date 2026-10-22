# Single-well and grid workflows

Branch preview: `feature/single-well-analysis`, pushed commit `5db81d4`.
These APIs are documented from that branch; installation from PyPI or `dev`
does not imply that they are available there yet.

The new workflows let you select a single emitter, complete an RCS/RDS well
grid from anchors, and place USAF line profiles interactively. Product lookup
provides target-specific labels from a SKU or serial number.

| Workflow | Guide | Example in the pushed branch |
| --- | --- | --- |
| Concentration and depth grids | [Interactive well grids](Interactive-Well-Grids) | `qal/examples/concentration_rcs/concentration_gui_example.py`; `qal/examples/depth_rds/depth_gui_example.ipynb` |
| USAF resolution profiles | [Interactive resolution analysis](Interactive-Resolution-Analysis) | `qal/examples/resolution_rrt/rrt_gui_example.py` |
| Single RET emitter | [Product lookup and RET](Product-Lookup-and-RET) | `qal/examples/radiometric_emitter_ret/ret_gui_example.py` |

## Reading images

```python
from qal.util import load_grayscale_image, describe_stored_values, to_grayscale
from skimage import io

image = load_grayscale_image("target.tiff")
print(describe_stored_values(image).summary())

# If a color measurement should use luminance rather than channel zero:
color = io.imread("target.png")
gray = to_grayscale(color, method="rgb2gray")
```

`load_grayscale_image` retains stored samples: 0–255 in a `uint16` TIFF stays
0–255. Its default color policy selects the first channel, including RGBA
images; it does not choose the brightest channel. Choose the scientifically
appropriate channel or call `to_grayscale` explicitly before analysis.
`to_grayscale` supports RGB average, scikit-image luminance, and a callable;
the built-in conversions restore the source dtype.

The added compatibility tests exercise 8-bit TIFF/PNG/BMP, 16-bit TIFF/PNG,
RGB TIFF/PNG/BMP, decoded JPEG, and ordinary grayscale multipage TIFFs.
JPEG acceptance does not make lossy data equivalent to an acquisition TIFF.
Stored-value preservation and normalized dtype conversion are different
operations; see [scikit-image's dtype guide](https://scikit-image.org/docs/stable/user_guide/data_types.html).

The loader uses a shape heuristic: a last dimension of 3 or 4 denotes color.
A grayscale stack whose width is 3 or 4 is ambiguous; index that stack explicitly.
Color multipage stacks and singleton spatial dimensions need explicit
selection before using this loader. OME axes, arbitrary channel layouts,
calibration metadata, and ImageJ/Fiji equivalence have not been validated.

## What the pictures demonstrate

The linked pages include PNG stills and looping GIFs captured from the actual
Matplotlib selection sessions. Mouse callbacks add and drag markers; the
real preview and profile code renders each frame. They show figure content
only, with no desktop or internal sample images.

RCS/RDS images are generated grids with illustrative stored intensities.
RRT uses the tracked USAF template. Neither represents a measured device
performance result. The GIFs are scripted figure captures, not native window
screen recordings or proof of OS/backend interoperability.

## Reproducing the demonstration

From the repository root, with the branch installed in the active environment:

```sh
MPLBACKEND=Agg python tools/capture_feature_demos.py
```

The capture script is part of the accompanying validation additions, separate
from the original pushed feature set. It writes PNG/GIF assets, synthetic well
statistics CSVs, RRT selection JSON, and a provenance manifest to `doc/wiki/images`.

For interactive use, a desktop Matplotlib backend blocks until Enter. Closing
before confirmation returns `None`. A JupyterLab/ipympl session returns a
session object immediately; run the next analysis step after confirmation.
VS Code/Cursor notebook handling attempts a native window. Native backends and
notebook frontends still need a manual platform smoke test.
